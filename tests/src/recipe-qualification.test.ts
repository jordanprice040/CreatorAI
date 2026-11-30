// ADR-0105 (B1): build (recipe) qualifications in the app. The frozen v5 benchmarks and their
// scorer, then the runner end to end on a fixture plan connection with the test-double executor
// (not isolation evidence): admission per attempt, early stop, replacement after a lost lease,
// the owner's Stop, and which records lift the "unqualified trial" label.
import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, relative, resolve } from 'node:path';
import {
  CREDITS_OFF_STATEMENT,
  ContractError,
  RECIPE_BENCHMARK_IDS,
  RECIPE_BENCHMARK_INFO,
  AI_RUN_TASK_IDS,
  RECIPE_BENCHMARKS,
  RecipeBenchmarkOffersSchema,
  recipePasses,
  recipeQualificationMaxRequests,
  unqualifiedTrial,
  pythonBuildScale,
  SMALL_PYTHON_BUILD,
  type ErrorCode,
  type PlanConnection,
  type RecipeQualificationRecord,
} from '@creator/contracts';
import {
  ConnectionStore,
  NotificationStore,
  type CommandContext,
} from '@creator/db';
import { MemoryVault, PlanConnectionService } from '@creator/broker';
import { BUILD_ROLE_PROMPTS, canonicalHash } from '@creator/domain';
import {
  ProductSupervisor,
  digest,
  ROLE_CAUSED_STOPS,
  onlyBusyRefusal,
  refusalError,
  importsLedger,
  hasTopLevelFunction,
  pythonReadProblem,
  infrastructureStop,
  loadRecipeBenchmark,
  recipeFreezeProblems,
  structureBar,
} from '@creator/executor';
import {
  RecipeQualificationRunner,
  firstBuilderInputFloor,
  sendWhenFree,
  recipeBenchmarkOffers,
  startRecipeQualification,
} from '../../apps/api/dist/recipe-qualification.js';
import { freshDatabase } from './pg-harness.js';
import { fakePlan } from './plan-fakes.js';
import { TestDoubleExecutor } from './artifact-double.js';

const root = new URL('../../', import.meta.url);
const path = (p: string) => new URL(p, root);
const text = (p: string) => readFileSync(path(p), 'utf8');
const json = (p: string) => JSON.parse(text(p)) as Record<string, unknown>;
const SETTINGS = json(
  'config/connections/chatgpt-plan.json',
) as unknown as PlanConnection['settings'];
const owner: CommandContext = { actorId: randomUUID() };
/** The November 6 versions the v5 copies were made from. */
const SOURCES: Record<string, string> = {
  'p15-small-signup-v5': 'config/web-benchmarks/p15-small-signup-v4',
  'p14-small-wordtally-v5': 'config/repo-benchmarks/p14-small-wordtally-v2',
  'p14-larger-ledgercheck-v5':
    'config/repo-benchmarks/v4/p14-larger-ledgercheck-v4',
  // ADR-0115: v6 copies v5 and changes only the answer form.
  'p14-larger-ledgercheck-v6':
    'config/recipe-benchmarks/p14-larger-ledgercheck-v5',
};
const rejects = (code: ErrorCode, p: Promise<unknown>, detail?: RegExp) =>
  assert.rejects(p, (e: unknown) => {
    assert.ok(e instanceof ContractError, String(e));
    assert.equal(
      e.code,
      code,
      `${e.code}: ${e.message} ${e.details.join(' | ')}`,
    );
    if (detail)
      assert.ok(
        [e.message, ...e.details].some((d) => detail.test(d)),
        [e.message, ...e.details].join(' | '),
      );
    return true;
  });
const until = async (f: () => boolean | Promise<boolean>, ms = 5000) => {
  const end = Date.now() + ms;
  while (!(await f())) {
    if (Date.now() > end) throw new Error('timed out waiting');
    await new Promise((r) => setTimeout(r, 20));
  }
};
function files(dir: string): string[] {
  return readdirSync(dir)
    .flatMap((n) => {
      const p = join(dir, n);
      return statSync(p).isDirectory() ? files(p) : [p];
    })
    .sort();
}
/** The reference solution of a v5 benchmark, as package-relative paths. */
function reference(id: string) {
  const dir = resolve(
    fileURLToPath(new URL(`config/recipe-benchmarks/${id}/reference/`, root)),
  );
  // Bytecode a local reference run left behind is never part of the solution.
  return files(dir)
    .filter((f) => !f.includes('__pycache__'))
    .map((f) => ({
      path: relative(dir, f).split('\\').join('/'),
      content: readFileSync(f, 'utf8'),
    }));
}

// ---- The frozen benchmarks ---------------------------------------------------------------

test('ADR-0105: each v5 benchmark is frozen, intact and loads with the studio limits', async () => {
  for (const id of RECIPE_BENCHMARK_IDS) {
    assert.deepEqual(await recipeFreezeProblems(id), [], id);
    const b = await loadRecipeBenchmark(id);
    assert.equal(b.info, RECIPE_BENCHMARK_INFO[id]);
    assert.equal(b.extended.length, b.info.extended_cases);
    assert.equal(
      b.freeze_sha256,
      digest(readFileSync(path(`config/recipe-benchmarks/${id}/FREEZE.json`))),
    );
    assert.equal(
      recipeQualificationMaxRequests(b.info),
      // ADR-0133: the thesis run's tasks have one attempt each.
      2 * b.info.attempts * b.info.caps.max_calls,
    );
  }
  const offers = RecipeBenchmarkOffersSchema.parse(
    await recipeBenchmarkOffers(),
  );
  assert.equal(
    offers.role_prompts.builder_prompt_sha256,
    digest(BUILD_ROLE_PROMPTS.builder),
  );
  assert.deepEqual(
    offers.benchmarks.map((o) => [o.id, o.freeze_problems.length]),
    RECIPE_BENCHMARK_IDS.map((id) => [id, 0]),
  );
});

test('ADR-0105: the freezes name the scorer and the web checker the studio runs', () => {
  const scorer = digest(
    readFileSync(path('packages/executor/src/recipe-scoring.ts')),
  );
  const checker = digest(
    readFileSync(path('packages/executor/worker/web_recipe.py')),
  );
  const structureScorer = digest(
    readFileSync(path('packages/executor/src/recipe-structure.ts')),
  );
  for (const id of RECIPE_BENCHMARK_IDS) {
    const f = json(`config/recipe-benchmarks/${id}/FREEZE.json`) as {
      files: Record<string, string>;
    };
    assert.equal(
      f.files['scorer:recipe-scoring.ts'],
      scorer,
      `${id}: scorer changed`,
    );
    // ADR-0114: a benchmark with a frozen structure rule names the code that checks it too.
    const rule = (
      json(`config/recipe-benchmarks/${id}/expectations.json`) as {
        structure?: unknown;
      }
    ).structure;
    assert.equal(
      f.files['scorer:recipe-structure.ts'],
      rule ? structureScorer : undefined,
      `${id}: structure scorer`,
    );
    if (RECIPE_BENCHMARK_INFO[id].recipe === 'static-web/1')
      assert.equal(
        f.files['checker:web_recipe.py'],
        checker,
        `${id}: checker changed`,
      );
  }
});

test('ADR-0105: a v5 copy has the same task, spec, cases and reference as its source', () => {
  for (const id of RECIPE_BENCHMARK_IDS) {
    // ADR-0114: a benchmark written new copies nothing.
    if (RECIPE_BENCHMARK_INFO[id].copied_from === null) {
      assert.equal(SOURCES[id], undefined, id);
      continue;
    }
    const base = SOURCES[id]!;
    assert.equal(RECIPE_BENCHMARK_INFO[id].copied_from, base.split('/').at(-1));
    const a = json(`${base}/spec.json`) as { content: unknown };
    const b = json(`config/recipe-benchmarks/${id}/spec.json`) as {
      content: unknown;
    };
    assert.deepEqual(b.content, a.content, `${id}: spec content`);
    const ref = (dir: string) =>
      files(resolve(fileURLToPath(path(dir)))).map((f) => [
        relative(resolve(fileURLToPath(path(dir))), f),
        readFileSync(f, 'utf8'),
      ]);
    assert.deepEqual(
      ref(`config/recipe-benchmarks/${id}/reference/`),
      ref(`${base}/reference/`),
      `${id}: reference`,
    );
    if (RECIPE_BENCHMARK_INFO[id].extended_cases) {
      const x = json(`${base}/extended-cases.json`) as { cases: unknown };
      const y = json(`config/recipe-benchmarks/${id}/extended-cases.json`) as {
        cases: unknown;
      };
      assert.deepEqual(y.cases, x.cases, `${id}: extended cases`);
    }
  }
});

test('ADR-0105: the structure bar reads the package, and infrastructure stops are named exactly', () => {
  const ok = reference('p14-larger-ledgercheck-v5');
  assert.equal(structureBar(ok).passed, true);
  const noFn = ok.map((f) =>
    f.path === 'src/ledger/rules.py'
      ? { ...f, content: 'X = 1\n  def inner(): pass\n' }
      : f,
  );
  assert.match(
    structureBar(noFn).detail,
    /rules\.py has no top-level function/,
  );
  const noImport = ok.map((f) =>
    f.path === 'src/main.py'
      ? { ...f, content: '# from ledger import x\nprint(1)\n' }
      : f,
  );
  assert.match(structureBar(noImport).detail, /does not import from ledger/);
  assert.match(
    structureBar(ok.filter((f) => f.path !== 'src/ledger/parse.py')).detail,
    /parse\.py is missing/,
  );
  // Review 4 L-1: a backslash followed by a blank or comment line at the end is valid Python.
  for (const content of [
    'def f():\n    return 1 \\\n\n',
    'def f():\r\n    return 1 \\\r\n\r\n',
    'def f():\n    return 1 \\\n# c\n',
  ])
    assert.equal(pythonReadProblem(content), null, JSON.stringify(content));
  // Re-review N-1: a module that can't be read as Python fails, as v4's parse did.
  for (const [content, why] of [
    ['def f(): pass\ndef g(\n', /a bracket is never closed/],
    ["def f(): pass\nx = 'open\n", /a string is never closed/],
    ['def f(): pass\nx = 1)\n', /closed that was never opened/],
    ['def f(): pass\nx = 1 \\', /continues past the end/],
    ['def f(): pass\nx = 1 \\\n', /continues past the end/],
    ['def f(): pass\r\nx = 1 \\\r\n', /continues past the end/],
    ['def f(): pass\n\\\n', /continues past the end/],
  ] as const) {
    const bad = ok.map((f) =>
      f.path === 'src/ledger/report.py' ? { ...f, content } : f,
    );
    assert.match(
      structureBar(bad).detail,
      /report\.py can't be read as Python/,
    );
    assert.match(structureBar(bad).detail, why);
  }
  assert.equal(
    infrastructureStop('Error: Role stopped: failed plan_limit'),
    true,
  );
  assert.equal(
    infrastructureStop('Error: The worker did not finish check A3'),
    true,
  );
  assert.equal(
    infrastructureStop('Error: Plan roles are not ready: signed out'),
    true,
  );
  assert.equal(infrastructureStop('Error: Repair limit reached'), false);
  assert.equal(
    infrastructureStop('Reviewer blocked: Error: Role stopped: x'),
    false,
  );
  // Review 1 L-1: the v4 grader's rule, read as Python: strings and comments are not code.
  assert.equal(hasTopLevelFunction('"""\ndef x(): pass\n"""\nX = 1\n'), false);
  assert.equal(hasTopLevelFunction("s = 'def x(): pass'\n"), false);
  assert.equal(
    hasTopLevelFunction('@dec\ndef f(a,\n      b):\n    pass\n'),
    true,
  );
  assert.equal(hasTopLevelFunction('async def f():\n    pass\n'), false);
  assert.equal(importsLedger('import os, ledger\n'), true);
  assert.equal(importsLedger('import os, ledger.rules as r\n'), true);
  assert.equal(
    importsLedger('from .ledger.report import (\n    a,\n    b,\n)\n'),
    true,
  );
  assert.equal(
    importsLedger('def main():\n    from ledger import parse\n'),
    true,
  );
  assert.equal(importsLedger('if True: import ledger\n'), true);
  assert.equal(importsLedger('s = "import ledger"\n# import ledger\n'), false);
  assert.equal(importsLedger('"""\nfrom ledger import x\n"""\n'), false);
  assert.equal(importsLedger('import ledgers\nfrom . import ledger\n'), false);
  // Review 1 L-2 and M-1: only a request that got no answer, or one refused at admission, is
  // infrastructure; an answer the role itself caused to fail is the model's work.
  for (const code of [
    'network_error',
    'provider_error',
    'stream_interrupted',
    'rate_limited',
    'auth_failed',
    'token_unavailable',
    'claude_usage_limit',
    'claude_sign_in_invalid',
    'unavailable',
  ])
    assert.equal(
      infrastructureStop(`Error: Role stopped: failed ${code}`),
      true,
      code,
    );
  for (const code of ROLE_CAUSED_STOPS)
    assert.equal(
      infrastructureStop(`Error: Role stopped: failed ${code}`),
      false,
      code,
    );
  // Re-review L-1: a refusal keeps its codes; the input cap and the attempt's own limit are
  // the roles' work, every other refusal is not.
  const refused = (reasons: { code: string; text: string }[]) =>
    String(
      refusalError(
        new ContractError(
          'ACCESS_DENIED',
          'This plan request is not admitted.',
          reasons.map((r) => r.text),
          reasons,
        ),
      ),
    );
  for (const [code, text, infra] of [
    ['request_open', 'An earlier plan request has an unknown outcome.', true],
    ['daily_cap_reached', 'The studio daily request cap is reached.', true],
    ['sign_in', 'Not signed in with ChatGPT.', true],
    [
      'cap_reached',
      'The request input is larger than the per-request input cap.',
      false,
    ],
  ] as const)
    assert.equal(infrastructureStop(refused([{ code, text }])), infra, code);
  assert.equal(
    infrastructureStop(
      refused([
        { code: 'request_open', text: 'Another plan request is running.' },
        { code: 'cap_reached', text: 'The request input is too large.' },
      ]),
    ),
    false,
  );
  const notCovered = (detail: string) =>
    String(
      refusalError(
        new ContractError(
          'ACCESS_DENIED',
          'This build qualification request is not covered by its start.',
          [detail],
        ),
      ),
    );
  assert.equal(
    infrastructureStop(notCovered('This attempt has used its 8 requests.')),
    false,
  );
  assert.match(
    notCovered('This attempt has used its 8 requests.'),
    /^Error: Plan request refused \(attempt_request_limit\)/,
  );
  assert.equal(
    infrastructureStop(
      notCovered('The request names another build than the attempt recorded.'),
    ),
    true,
  );
  assert.equal(refusalError(new Error('x')), null);
  // Re-review L-3: only "another request is running" makes a role request wait.
  const busy = (code: string, text: string) =>
    new ContractError('ACCESS_DENIED', 'x', [text], [{ code, text }]);
  assert.equal(
    onlyBusyRefusal(
      busy(
        'request_open',
        'Another plan request is already running (one at a time).',
      ),
    ),
    true,
  );
  assert.equal(
    onlyBusyRefusal(
      busy('request_open', 'An earlier plan request has an unknown outcome.'),
    ),
    false,
  );
  // Re-review L-2: one rule for a refused model on every route.
  assert.equal(
    infrastructureStop('Error: Role stopped: failed model_refused'),
    false,
  );
});

test('review 1 N-3: tool leftovers beside a benchmark neither break nor join its freeze', async (t) => {
  await mkdir(resolve('.verification'), { recursive: true });
  const tmp = await mkdtemp(join(resolve('.verification'), 'recipe-freeze-'));
  t.after(() => rm(tmp, { recursive: true, force: true }));
  const id = 'p14-small-wordtally-v5';
  await cp(
    fileURLToPath(path(`config/recipe-benchmarks/${id}/`)),
    join(tmp, id),
    {
      recursive: true,
    },
  );
  await mkdir(join(tmp, id, 'reference/src/__pycache__'), { recursive: true });
  await writeFile(
    join(tmp, id, 'reference/src/__pycache__/main.cpython-312.pyc'),
    'x',
  );
  await writeFile(join(tmp, id, '.DS_Store'), 'x');
  const root = pathToFileURL(`${tmp}/`);
  assert.deepEqual(await recipeFreezeProblems(id, root), []);
  await writeFile(join(tmp, id, 'reference/src/extra.py'), 'x = 1\n');
  assert.match(
    (await recipeFreezeProblems(id, root)).join(' '),
    /reference\/src\/extra\.py was added after the freeze/,
  );
});

test('ADR-0112: the small Python build limits are the small benchmark’s own, and the larger benchmark is past them', () => {
  const shape = (id: string) => {
    const dir = `config/recipe-benchmarks/${id}`;
    const files: { path: string; size: number }[] = [];
    const walk = (d: string) => {
      for (const e of readdirSync(path(d), { withFileTypes: true }))
        if (e.isDirectory()) walk(`${d}${e.name}/`);
        else
          files.push({
            path: `${d}${e.name}`,
            size: statSync(path(`${d}${e.name}`)).size,
          });
    };
    walk(`${dir}/reference/`);
    const spec = json(`${dir}/spec.json`) as {
      content: { acceptance_checks: { cases?: unknown[] }[] };
    };
    const cases = spec.content.acceptance_checks.reduce(
      (n, c) => n + (c.cases?.length ?? 0),
      0,
    );
    return { files, cases };
  };
  const small = shape('p14-small-wordtally-v5');
  assert.equal(
    small.files.filter((f) => f.path.endsWith('.py') && f.size > 0).length,
    SMALL_PYTHON_BUILD.python_files,
  );
  assert.equal(small.cases, SMALL_PYTHON_BUILD.cases);
  assert.equal(pythonBuildScale(small.files, small.cases), 'small');
  const larger = shape('p14-larger-ledgercheck-v5');
  assert.equal(pythonBuildScale(larger.files, larger.cases), 'larger');
  // Larger by modules alone: same case count as the small one.
  assert.equal(larger.cases, SMALL_PYTHON_BUILD.cases);
  assert.deepEqual(RECIPE_BENCHMARKS['python-build/1'], [
    'p14-larger-ledgercheck-v5',
    'p14-larger-ledgercheck-v6',
  ]);
});

test('ADR-0105: only a finished, non-fixture qualified record lifts the trial label, for its own roles', () => {
  assert.ok(RECIPE_BENCHMARKS['static-web/1']!.includes('p15-small-signup-v5'));
  const roles = {
    connection_id: randomUUID(),
    model_id: 'm',
    builder_prompt_sha256: digest(BUILD_ROLE_PROMPTS.builder),
    reviewer_prompt_sha256: digest(BUILD_ROLE_PROMPTS.reviewer),
  };
  const record = (
    over: Partial<RecipeQualificationRecord>,
  ): RecipeQualificationRecord => ({
    id: randomUUID(),
    workspace_id: randomUUID(),
    recipe: 'static-web/1',
    benchmark_id: 'p15-small-signup-v5',
    freeze_sha256: 'a'.repeat(64),
    max_input_chars: 64000,
    source: 'in_app',
    fixture: false,
    state: 'qualified',
    attempts_needed: 3,
    passed: 3,
    reason: null,
    evidence: null,
    attempts: [],
    queued: [],
    queue_note: null,
    follows: null,
    executing: false,
    version: 4,
    created_by: randomUUID(),
    created_at: new Date().toISOString(),
    finished_at: new Date().toISOString(),
    ...roles,
    ...over,
  });
  assert.equal(
    unqualifiedTrial('static-web/1', roles, recipePasses([record({})])),
    false,
  );
  for (const other of [
    record({ fixture: true }),
    record({ state: 'not_qualified', passed: 1 }),
    record({ state: 'running', passed: 2 }),
    record({ state: 'stopped' }),
    record({ connection_id: randomUUID() }),
    record({ benchmark_id: 'p15-small-signup-v3' }),
    record({ reviewer_prompt_sha256: digest('an older reviewer prompt') }),
  ])
    assert.equal(
      unqualifiedTrial('static-web/1', roles, recipePasses([other])),
      true,
    );
});

// ---- The runner, end to end ---------------------------------------------------------------

/** A fixture connection signed in, with model m verified (and optionally both roles qualified). */
async function setup(t: test.TestContext) {
  const db = await freshDatabase(t);
  if (!db) return null;
  const store = new ConnectionStore(db.pool);
  await store.ensureActor({
    id: owner.actorId,
    kind: 'human',
    display_name: 'owner',
  });
  // The roles answer from the packet they receive: the reference solution, then an approval.
  const answer = {
    id: 'p15-small-signup-v5' as string,
    reviewer: 'approve',
    /** Awaited before each answer, so a test can act while a request is in flight. */
    before: async () => {},
    /** Answer every role request with the ChatGPT plan's refusal of the model. */
    refuseModel: false,
    /**
     * ADR-0114: answer each round in parts of at most this many characters of file content
     * (complete: false until the last), as builder/2 allows; 0 sends one answer.
     */
    partChars: 0,
    /** Every builder packet received, for checks on what the build was given. */
    builderPackets: [] as {
      limits?: { deadline: string };
      round?: { part: number };
    }[],
    /** ADR-0115: the builder answers as record 49fe5782 did, tool-call lines then one fence. */
    invokePreamble: false,
  };
  const fake = await fakePlan({
    beforeResponse: () => answer.before(),
    respond: (body) => {
      if (
        answer.refuseModel &&
        (body.instructions === BUILD_ROLE_PROMPTS.builder ||
          body.instructions === BUILD_ROLE_PROMPTS.reviewer)
      )
        return {
          kind: 'error' as const,
          status: 400,
          code: 'subscription_sharing_unsupported_capability',
          param: 'model',
        };
      const input = (body.input as { content: string }[])[0]!.content;
      if (body.instructions === BUILD_ROLE_PROMPTS.builder) {
        const p = JSON.parse(input) as {
          candidate: string;
          files: { path: string; hash: string }[];
          limits?: { deadline: string };
          round?: {
            part: number;
            staged: { path: string; before_hash: string | null }[];
          };
        };
        answer.builderPackets.push(p);
        const all = reference(answer.id);
        const parts: (typeof all)[] = [];
        for (const f of all) {
          const last = parts.at(-1);
          if (
            last &&
            (!answer.partChars ||
              last.reduce((n, x) => n + x.content.length, 0) +
                f.content.length <=
                answer.partChars)
          )
            last.push(f);
          else parts.push([f]);
        }
        const part = p.round?.part ?? 1;
        const hashOf = (path: string) =>
          p.files.find((x) => x.path === path)?.hash ??
          p.round?.staged.find((x) => x.path === path)?.before_hash ??
          null;
        const builder = JSON.stringify({
          summary: 'Reference solution',
          blocker: null,
          submission: {
            expected_commit: p.candidate,
            changes: (parts[part - 1] ?? []).map((f) => ({
              path: f.path,
              before_hash: hashOf(f.path),
              content: f.content,
            })),
            ...(answer.partChars ? { complete: part >= parts.length } : {}),
          },
        });
        return answer.invokePreamble
          ? `\n<invoke name="note">na</invoke>\n</invoke>\n\`\`\`json\n${builder}\n\`\`\``
          : builder;
      }
      if (body.instructions === BUILD_ROLE_PROMPTS.reviewer) {
        const p = JSON.parse(input) as Record<string, string>;
        return JSON.stringify({
          candidate: p.candidate,
          spec_hash: p.spec_hash,
          task_hash: p.task_hash,
          verdict: answer.reviewer,
          findings:
            answer.reviewer === 'approve'
              ? []
              : [
                  {
                    severity: 'high',
                    title: 'Fixture',
                    detail: 'Fixture finding.',
                  },
                ],
        });
      }
      return 'ok';
    },
  });
  t.after(() => fake.close());
  const service = new PlanConnectionService({
    store,
    vault: new MemoryVault(),
    fixtureEndpoints: { auth_base: fake.auth_base, api_base: fake.api_base },
    openBrowser: () => {},
    callbackPort: 0,
  });
  const ws = await store.createWorkspace(owner, {
    name: 'Recipe fixture',
    record_mode: 'fixture',
  });
  const conn = await store.createPlanConnection(owner, ws.id, {
    label: 'ChatGPT plan',
    settings: SETTINGS,
  });
  const s = await service.beginSignIn(owner, ws.id, conn.id, {
    open_browser: false,
  });
  assert.equal(await fake.approve(s.authorization_url), 200);
  await until(() => service.signInStatus(conn.id)?.state !== 'pending');
  const current = async () =>
    (await store.planConnectionDetail(owner, ws.id, conn.id)).connection;
  let c = await current();
  await store.attestPlanCredits(owner, ws.id, c.id, {
    expected_version: c.version,
    statement: CREDITS_OFF_STATEMENT,
    checked_on: '2026-11-14',
  });
  c = await current();
  await store.acceptPlanCaps(owner, ws.id, c.id, {
    expected_version: c.version,
    settings_hash: c.settings_hash,
  });
  c = await current();
  const grant = await store.createPlanVerificationGrant(owner, ws.id, c.id, {
    expected_version: c.version,
    model_id: 'm',
    path: 'responses',
    expires_in_minutes: 5,
  });
  await service.verifyModel(owner, ws.id, c.id, {
    id: grant.id,
    model_id: 'm',
  });
  /** Both build roles qualified under the current prompts, as the T12 runs would leave them. */
  const qualifyRoles = async () => {
    for (const [task, prompt] of [
      ['patch_build', BUILD_ROLE_PROMPTS.builder],
      ['independent_review', BUILD_ROLE_PROMPTS.reviewer],
    ] as const) {
      const manifest = {
        cases: [{ input: [{ role: 'system', text: prompt }] }],
      };
      await db.pool.query(
        `insert into plan_qualifications (id, connection_id, model_id, task_class, manifest,
           manifest_hash, min_held_out_cases, floor, state, development, held_out, created_by,
           decided_at)
         values ($1,$2,'m',$3,$4,$5,3,'{}','qualified','[]','[]',$6,clock_timestamp())`,
        [
          randomUUID(),
          conn.id,
          task,
          manifest,
          canonicalHash(manifest),
          owner.actorId,
        ],
      );
    }
  };
  const parent = resolve('.verification/recipe-qualification-tests');
  await mkdir(parent, { recursive: true });
  const dir = await mkdtemp(join(parent, 'case-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const products = new ProductSupervisor(join(dir, 'products'));
  const double = new TestDoubleExecutor(products);
  const errors: unknown[] = [];
  const runner = new RecipeQualificationRunner({
    store,
    service,
    products,
    executor: double,
    onError: (e) => errors.push(e),
  });
  t.after(() => runner.stop());
  const start = (benchmark_id: string) =>
    startRecipeQualification(store, owner, ws.id, conn.id, {
      benchmark_id,
      model_id: 'm',
    });
  const run = async (id: string) => {
    await runner.sweep();
    await runner.idle();
    return store.getRecipeQualification(owner, ws.id, id);
  };
  return {
    db,
    store,
    fake,
    service,
    ws,
    conn,
    answer,
    qualifyRoles,
    double,
    runner,
    start,
    run,
    errors,
  };
}

test('ADR-0105: a web qualification needs both roles qualified, then runs three attempts to qualified', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await rejects(
    'INVALID_TRANSITION',
    s.start('p15-small-signup-v5'),
    /isn't qualified as the builder/,
  );
  await rejects(
    'INVALID_TRANSITION',
    s.start('p15-small-signup-v5'),
    /isn't qualified as the reviewer/,
  );
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  assert.equal(q.state, 'running');
  assert.equal(
    q.fixture,
    true,
    'a fixture connection says nothing about a real model',
  );
  assert.equal(q.attempts_needed, 3);
  // One build qualification at a time on a connection.
  await rejects(
    'INVALID_TRANSITION',
    s.start('p15-small-signup-v5'),
    /already running/,
  );
  const sent = s.fake.responseRequests.length;
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'qualified', done.reason ?? '');
  assert.equal(done.passed, 3);
  assert.equal(done.attempts.length, 3);
  for (const a of done.attempts) {
    assert.equal(a.state, 'passed', a.reason ?? '');
    assert.equal(a.requests, 2);
    assert.ok(a.build_id && a.product_id);
    assert.deepEqual(
      a.result!.bars.map((b) => [b.key, b.passed]),
      [
        ['build_verified', true],
        ['requests_within_cap', true],
        ['package_verified', true],
      ],
    );
  }
  assert.equal(s.fake.responseRequests.length - sent, 6);
  // Every role request belongs to its attempt and build, outside any catalog run.
  const { rows } = await s.db.pool.query(
    `select run_id, build_id, recipe_attempt_id, task_class, purpose, data_class
       from plan_requests where recipe_attempt_id is not null order by started_at`,
  );
  assert.equal(rows.length, 6);
  for (const r of rows) {
    assert.equal(r.run_id, null);
    assert.equal(r.purpose, 'task');
    assert.equal(r.data_class, 'synthetic');
    const a = done.attempts.find((x) => x.id === r.recipe_attempt_id)!;
    assert.equal(r.build_id, a.build_id);
  }
  assert.deepEqual(
    rows.map((r) => r.task_class),
    [
      'patch_build',
      'independent_review',
      'patch_build',
      'independent_review',
      'patch_build',
      'independent_review',
    ],
  );
  // Nothing landed in the studio's catalog.
  const runs = await s.db.pool.query(
    "select count(*)::int as n from entities where kind = 'run'",
  );
  assert.equal(runs.rows[0].n, 0);
  // The fixture record is listed but does not lift the label.
  const list = await s.store.listRecipeQualifications(
    owner,
    s.ws.id,
    s.conn.id,
  );
  assert.equal(list.length, 1);
  assert.deepEqual(recipePasses(list), []);
  await s.db.pool.query(
    'update recipe_qualifications set fixture = false where id = $1',
    [q.id],
  );
  const roles = {
    connection_id: s.conn.id,
    model_id: 'm',
    builder_prompt_sha256: done.builder_prompt_sha256,
    reviewer_prompt_sha256: done.reviewer_prompt_sha256,
  };
  assert.equal(
    unqualifiedTrial(
      'static-web/1',
      roles,
      recipePasses(
        await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id),
      ),
    ),
    false,
  );
});

test('ADR-0105: an attempt admits only its own role requests, within its limit, while it runs', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  const lease = await s.store.leaseRecipeQualification('holder-a', 60_000);
  assert.equal(lease?.id, q.id);
  const next = await s.store.nextRecipeAttempt(q.id, 'holder-a', 4);
  assert.equal(next.kind, 'attempt');
  if (next.kind !== 'attempt') return;
  const buildId = randomUUID();
  const role = (over: Record<string, unknown> = {}) =>
    s.service.buildRole(owner, s.ws.id, s.conn.id, {
      role: 'builder',
      model_id: 'm',
      run_id: null,
      build_id: buildId,
      data_class: 'synthetic',
      input: JSON.stringify({ candidate: 'c', files: [] }),
      timeout_ms: 5000,
      logical_operation_id: randomUUID(),
      recipe_attempt_id: next.attempt_id,
      ...over,
    } as Parameters<typeof s.service.buildRole>[3]);
  const sent = s.fake.responseRequests.length;
  // Before the attempt records its build, no build is covered.
  await rejects('ACCESS_DENIED', role());
  assert.ok(
    await s.store.recordRecipeAttemptBuild(next.attempt_id, 'holder-a', {
      product_id: randomUUID(),
      build_id: buildId,
    }),
  );
  assert.equal(
    await s.store.recordRecipeAttemptBuild(next.attempt_id, 'holder-a', {
      product_id: randomUUID(),
      build_id: randomUUID(),
    }),
    false,
    'an attempt records one build',
  );
  await rejects('ACCESS_DENIED', role({ build_id: randomUUID() }));
  await rejects('ACCESS_DENIED', role({ model_id: 'other' }));
  await rejects('NOT_FOUND', role({ recipe_attempt_id: randomUUID() }));
  assert.equal(s.fake.responseRequests.length, sent, 'nothing was sent');
  for (let i = 0; i < 4; i++) {
    const r = await role();
    assert.equal(r.status, 'succeeded');
  }
  await rejects('ACCESS_DENIED', role(), /used its 4 requests/);
  assert.equal(s.fake.responseRequests.length, sent + 4);
  // Once the owner stops it, the attempt admits nothing more.
  const before = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  const stopped = await s.store.stopRecipeQualification(owner, s.ws.id, q.id, {
    expected_version: before.version,
  });
  assert.equal(stopped.state, 'stopped');
  assert.equal(stopped.attempts[0]!.state, 'invalid');
  await rejects('ACCESS_DENIED', role());
  await rejects(
    'INVALID_TRANSITION',
    s.store.stopRecipeQualification(owner, s.ws.id, q.id, {
      expected_version: stopped.version,
    }),
  );
  assert.equal(s.fake.responseRequests.length, sent + 4);
  // ADR-0116 (N1) check 12c: a qualification the person stopped themselves sends nothing.
  await s.store.drainOutbox();
  assert.deepEqual(
    (await new NotificationStore(s.db.pool).notifications(owner)).items.filter(
      (n) => n.subject_kind === 'recipe_qualification',
    ),
    [],
  );
});

test('ADR-0105: the first failed attempt ends a Python qualification as not qualified', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  s.answer.id = 'p14-small-wordtally-v5';
  // The worktree QA passes; the exported package then prints the wrong thing.
  s.double.packageOutput = 'not the expected output\n';
  const q = await s.start('p14-small-wordtally-v5');
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'not_qualified', done.reason ?? '');
  assert.equal(done.attempts.length, 1, 'the rest were not run');
  assert.equal(done.attempts[0]!.state, 'failed');
  assert.match(done.reason!, /Attempt 1 failed: .*0 of 3 attempts passed/);
  const bars = done.attempts[0]!.result!.bars;
  assert.equal(bars.find((b) => b.key === 'package_verified')?.passed, false);
});

test('ADR-0105: a Python qualification passes its extended cases on the exported package', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  s.answer.id = 'p14-larger-ledgercheck-v5';
  const q = await s.start('p14-larger-ledgercheck-v5');
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'qualified', done.reason ?? '');
  for (const a of done.attempts) {
    assert.deepEqual(a.result!.extended, { passed: 21, total: 21, failed: [] });
    assert.deepEqual(
      a.result!.bars.map((b) => [b.key, b.passed]),
      [
        ['build_verified', true],
        ['requests_within_cap', true],
        ['package_verified', true],
        ['extended_cases', true],
        ['structure', true],
      ],
    );
  }
});

test('ADR-0114: p14-xl-v1 needs a 120,000 input cap, runs in parts with its 2-hour deadline and its own structure rule', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  s.answer.id = 'p14-xl-v1';
  // Its answers may open with stray tool-call lines, as v6's may (Jordan's choice).
  s.answer.invokePreamble = true;
  // The reference holds more than the connection's 16,000-character answer cap: three parts.
  s.answer.partChars = 7000;
  const floor = RECIPE_BENCHMARK_INFO['p14-xl-v1'].min_input_chars;
  assert.equal(floor, 120_000);
  await setInputCap(s, floor - 1);
  await rejects(
    'INVALID_TRANSITION',
    s.start('p14-xl-v1'),
    /input cap \(119999 characters\) is smaller than this benchmark needs \(at least 120000/,
  );
  await setInputCap(s, floor);
  const before = Date.now();
  const q = await s.start('p14-xl-v1');
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'qualified', done.reason ?? '');
  assert.equal(done.attempts.length, 3);
  for (const a of done.attempts) {
    assert.equal(a.request_limit, 20);
    assert.deepEqual(a.result!.extended, { passed: 37, total: 37, failed: [] });
    const structure = a.result!.bars.find((b) => b.key === 'structure')!;
    assert.equal(structure.passed, true);
    // The frozen package rule ran, not the ledger's bar.
    assert.match(
      structure.detail,
      /src\/stockroom has __init__\.py and all 11 named modules/,
    );
  }
  const parts = s.answer.builderPackets.map((p) => p.round?.part);
  assert.ok(parts.includes(3), `answered in parts: ${parts.join(',')}`);
  // Each build was given the benchmark's own deadline, two hours, not the v5 hour.
  for (const p of s.answer.builderPackets) {
    const left = Date.parse(p.limits!.deadline) - before;
    assert.ok(left > 115 * 60_000 && left <= 121 * 60_000, String(left));
  }
});

test('ADR-0133 review 1 L-4: a one-attempt thesis run task records one pass, one fail, or one replaced invalid attempt', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  s.answer.invokePreamble = true;
  s.answer.partChars = 6000;
  await setInputCap(s, 60_000);
  const [larger, , , small] = AI_RUN_TASK_IDS;

  // A pass: one attempt is the whole record, with every bar, the structure bar included.
  s.answer.id = larger!;
  const q = await s.start(larger!);
  assert.equal(q.attempts_needed, 1);
  const pass = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(pass.state, 'qualified', pass.reason ?? '');
  assert.equal(pass.passed, 1);
  assert.equal(pass.attempts.length, 1);
  assert.equal(pass.max_input_chars, 60_000);
  assert.deepEqual(
    pass.attempts[0]!.result!.bars.map((b) => [b.key, b.passed]),
    [
      ['build_verified', true],
      ['requests_within_cap', true],
      ['package_verified', true],
      ['extended_cases', true],
      ['structure', true],
    ],
  );
  assert.equal(pass.attempts[0]!.request_limit, 8);

  // A fail: the reviewer blocks; the record ends not qualified after its one attempt.
  s.answer.id = small!;
  s.answer.reviewer = 'block';
  const fail = await s.run((await s.start(small!)).id);
  assert.deepEqual(s.errors, []);
  assert.equal(fail.state, 'not_qualified', fail.reason ?? '');
  assert.deepEqual(
    fail.attempts.map((a) => a.state),
    ['failed'],
  );

  // An invalid attempt (lost lease) is replaced once in the same slot, then the replacement
  // decides the record.
  s.answer.reviewer = 'approve';
  const q3 = await s.start(small!);
  assert.equal((await s.store.leaseRecipeQualification('a', 1))?.id, q3.id);
  const first = await s.store.nextRecipeAttempt(q3.id, 'a', 4);
  assert.equal(first.kind, 'attempt');
  await new Promise((r) => setTimeout(r, 30));
  const replaced = await s.run(q3.id);
  assert.deepEqual(s.errors, []);
  assert.equal(replaced.state, 'qualified', replaced.reason ?? '');
  assert.deepEqual(
    replaced.attempts.map((a) => [a.slot, a.state]),
    [
      [1, 'invalid'],
      [1, 'passed'],
    ],
  );
  assert.equal(
    replaced.attempts[1]!.replaces,
    (first as { attempt_id: string }).attempt_id,
  );
});

test('ADR-0115: leading invented tool-call lines fail a v5 attempt as they ran, and pass on v6', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  s.answer.invokePreamble = true;
  s.answer.id = 'p14-larger-ledgercheck-v5';
  const v5 = await s.run((await s.start('p14-larger-ledgercheck-v5')).id);
  assert.deepEqual(s.errors, []);
  assert.equal(v5.state, 'not_qualified', v5.reason ?? '');
  assert.equal(v5.attempts.length, 1);
  assert.equal(v5.attempts[0]!.state, 'failed');
  assert.match(v5.reason!, /SyntaxError: Unexpected token '<'/);

  s.answer.id = 'p14-larger-ledgercheck-v6';
  const v6 = await s.run((await s.start('p14-larger-ledgercheck-v6')).id);
  assert.deepEqual(s.errors, []);
  assert.equal(v6.state, 'qualified', v6.reason ?? '');
  assert.equal(v6.attempts.length, 3);
  for (const a of v6.attempts)
    assert.deepEqual(
      a.result!.bars.map((b) => [b.key, b.passed]),
      [
        ['build_verified', true],
        ['requests_within_cap', true],
        ['package_verified', true],
        ['extended_cases', true],
        ['structure', true],
      ],
    );
});

test('ADR-0115: v6 differs from v5 only in its name, notes and answer form', () => {
  const v5 = json(
    'config/recipe-benchmarks/p14-larger-ledgercheck-v5/expectations.json',
  );
  const v6 = json(
    'config/recipe-benchmarks/p14-larger-ledgercheck-v6/expectations.json',
  );
  assert.equal(v6.answer_wrapping, 'invoke_lines_then_json_fence');
  assert.equal(v5.answer_wrapping, undefined);
  const strip = (e: Record<string, unknown>) => {
    const {
      benchmark_id: _a,
      copied_from: _b,
      copy_note: _c,
      recut_note: _d,
      answer_wrapping: _e,
      answer_wrapping_note: _f,
      ...rest
    } = e;
    return rest;
  };
  assert.deepEqual(strip(v6), strip(v5));
  assert.deepEqual(
    {
      ...RECIPE_BENCHMARK_INFO['p14-larger-ledgercheck-v6'],
      id: 'x',
      label: 'x',
      copied_from: 'x',
      answer_wrapping: 'x',
    },
    {
      ...RECIPE_BENCHMARK_INFO['p14-larger-ledgercheck-v5'],
      id: 'x',
      label: 'x',
      copied_from: 'x',
      answer_wrapping: 'x',
    },
  );
  // Jordan chose (2026-11-15) that p14-xl-v1 accepts the same answer form as v6;
  // the thesis AI-only run tasks (ADR-0133) use it too, matching the qualified route.
  const v6Form = new Set<string>([
    'p14-larger-ledgercheck-v6',
    'p14-xl-v1',
    ...AI_RUN_TASK_IDS,
  ]);
  for (const id of RECIPE_BENCHMARK_IDS)
    assert.equal(
      RECIPE_BENCHMARK_INFO[id].answer_wrapping,
      v6Form.has(id) ? 'invoke_lines_then_json_fence' : 'one_json_fence',
      id,
    );
});

test('ADR-0105: a reviewer that blocks fails the attempt; a lost lease voids it and it is replaced once', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  // A lost lease: the attempt never reached a verdict, so it is invalid, never re-sent.
  const q = await s.start('p15-small-signup-v5');
  assert.equal((await s.store.leaseRecipeQualification('a', 1))?.id, q.id);
  const first = await s.store.nextRecipeAttempt(q.id, 'a', 4);
  assert.equal(first.kind === 'attempt' && first.replaces, null);
  await new Promise((r) => setTimeout(r, 30));
  assert.equal((await s.store.leaseRecipeQualification('b', 1))?.id, q.id);
  assert.equal(
    await s.store.recipeAttemptRunning(
      (first as { attempt_id: string }).attempt_id,
      'a',
    ),
    false,
  );
  const second = await s.store.nextRecipeAttempt(q.id, 'b', 4);
  assert.equal(second.kind, 'attempt');
  assert.equal(second.kind === 'attempt' && second.slot, 1);
  assert.equal(
    second.kind === 'attempt' && second.replaces,
    (first as { attempt_id: string }).attempt_id,
  );
  await new Promise((r) => setTimeout(r, 30));
  assert.equal((await s.store.leaseRecipeQualification('c', 60_000))?.id, q.id);
  assert.deepEqual(await s.store.nextRecipeAttempt(q.id, 'c', 4), {
    kind: 'end',
  });
  const r = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  assert.equal(r.state, 'stopped');
  assert.match(r.reason!, /stopped twice before a verdict/);
  assert.deepEqual(
    r.attempts.map((a) => a.state),
    ['invalid', 'invalid'],
  );

  // A reviewer that blocks is a failed attempt (a verdict on the roles' work), never replaced.
  s.answer.reviewer = 'block';
  const q2 = await s.start('p15-small-signup-v5');
  const done = await s.run(q2.id);
  assert.equal(done.state, 'not_qualified', done.reason ?? '');
  assert.equal(done.attempts.length, 1);
  assert.equal(done.attempts[0]!.state, 'failed');
  assert.equal(done.attempts[0]!.result!.bars[0]!.key, 'build_verified');
  assert.equal(done.attempts[0]!.result!.bars[0]!.passed, false);
});

test('review 1 M-1: an unknown outcome refuses Start, and mid-run it stops the qualification instead of failing the model', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const verification = (
    await s.db.pool.query(
      'select id, state from plan_requests where connection_id = $1',
      [s.conn.id],
    )
  ).rows[0] as { id: string; state: string };
  const mark = (state: string) =>
    s.db.pool.query('update plan_requests set state = $2 where id = $1', [
      verification.id,
      state,
    ]);
  await mark('unknown');
  await rejects(
    'INVALID_TRANSITION',
    s.start('p15-small-signup-v5'),
    /An earlier plan request on this connection has an unknown outcome/,
  );
  await mark(verification.state);
  const q = await s.start('p15-small-signup-v5');
  // While the builder's request is in flight, an earlier request's outcome becomes unknown (as
  // a Claude answer cut off at its time limit does). The reviewer's request is then refused at
  // admission: that judges nothing about the roles.
  let calls = 0;
  s.answer.before = async () => {
    if (++calls === 1) await mark('unknown');
  };
  const sent = s.fake.responseRequests.length;
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'stopped', done.reason ?? '');
  assert.match(
    done.reason!,
    /Stopped before attempt 1 \(its replacement\), which was not started: an earlier plan request/,
  );
  assert.deepEqual(
    done.attempts.map((a) => a.state),
    ['invalid'],
    'refused at admission is no verdict, and no replacement is spent on a refusal',
  );
  assert.match(done.attempts[0]!.reason!, /infrastructure/);
  assert.equal(
    s.fake.responseRequests.length - sent,
    1,
    'only the builder request was sent',
  );
});

test('review 1 M-1: another request running makes a qualification wait; one left running past its limit stops it', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  const id = (
    await s.db.pool.query(
      'select id from plan_requests where connection_id = $1',
      [s.conn.id],
    )
  ).rows[0].id as string;
  await s.db.pool.query(
    "update plan_requests set state = 'in_flight', started_at = clock_timestamp() where id = $1",
    [id],
  );
  assert.equal((await s.store.leaseRecipeQualification('a', 60_000))?.id, q.id);
  const wait = await s.store.nextRecipeAttempt(q.id, 'a', 4);
  assert.equal(wait.kind, 'wait');
  let r = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  assert.equal(r.state, 'running');
  assert.equal(r.attempts.length, 0, 'nothing was started or spent');
  assert.match(r.reason!, /Waiting for another plan request/);
  // The runner leaves it for a short wait instead of taking it again at once.
  assert.equal(await s.store.leaseRecipeQualification('b', 60_000), null);
  await s.db.pool.query(
    "update plan_requests set started_at = clock_timestamp() - interval '1 hour' where id = $1",
    [id],
  );
  assert.deepEqual(await s.store.nextRecipeAttempt(q.id, 'a', 4), {
    kind: 'end',
  });
  r = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  assert.equal(r.state, 'stopped');
  assert.match(r.reason!, /running past its time limit/);
  assert.equal(r.attempts.length, 0);
});

test('review 1 N-2: Stop during a running attempt voids it; the build it cut short is never recorded as a failure', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  let calls = 0;
  s.answer.before = async () => {
    // L-3: Stop needs no version, so a page that read an older one can still stop it.
    if (++calls === 1)
      await s.store.stopRecipeQualification(owner, s.ws.id, q.id, {});
  };
  const sent = s.fake.responseRequests.length;
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'stopped');
  assert.equal(done.reason, 'Stopped by the owner.');
  assert.deepEqual(
    done.attempts.map((a) => a.state),
    ['invalid'],
  );
  assert.equal(
    done.attempts[0]!.reason,
    'Stopped by the owner before a verdict.',
  );
  assert.equal(done.attempts[0]!.result, null, 'the late outcome was dropped');
  assert.equal(
    s.fake.responseRequests.length - sent,
    1,
    'nothing more was sent after Stop',
  );
});

test('re-review N-5: the runner waits for another request, then runs the qualification to its verdict', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  const id = (
    await s.db.pool.query(
      'select id from plan_requests where connection_id = $1',
      [s.conn.id],
    )
  ).rows[0].id as string;
  const before = (
    await s.db.pool.query(
      'select state, started_at from plan_requests where id = $1',
      [id],
    )
  ).rows[0] as { state: string; started_at: Date };
  await s.db.pool.query(
    "update plan_requests set state = 'in_flight', started_at = clock_timestamp() where id = $1",
    [id],
  );
  let r = await s.run(q.id);
  assert.equal(r.state, 'running');
  assert.equal(r.attempts.length, 0);
  assert.match(r.reason!, /Waiting for another plan request/);
  // The other request settles; the short lease lapses and the runner takes it again.
  await s.db.pool.query(
    'update plan_requests set state = $2, started_at = $3 where id = $1',
    [id, before.state, before.started_at],
  );
  await s.db.pool.query(
    'update recipe_qualifications set lease_until = clock_timestamp() where id = $1',
    [q.id],
  );
  r = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(r.state, 'qualified', r.reason ?? '');
  assert.deepEqual(
    r.attempts.map((a) => a.state),
    ['passed', 'passed', 'passed'],
  );
});

test('re-review N-4: a lost sign-in stops the qualification before an attempt is started', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  await s.db.pool.query(
    `update plan_connections set sign_in = jsonb_set(sign_in, '{state}', '"reauthorization_required"')
      where id = $1`,
    [s.conn.id],
  );
  const r = await s.run(q.id);
  assert.equal(r.state, 'stopped');
  assert.equal(r.attempts.length, 0, 'no attempt or replacement was spent');
  assert.match(r.reason!, /Stopped before attempt 1.*can't take requests now/);
});

test('re-review L-3: a role request waits while another request runs, within its bound', async () => {
  const busy = () =>
    new ContractError(
      'ACCESS_DENIED',
      'This plan request is not admitted.',
      ['Another plan request is already running (one at a time).'],
      [
        {
          code: 'request_open',
          text: 'Another plan request is already running (one at a time).',
        },
      ],
    );
  let n = 0;
  assert.equal(
    await sendWhenFree(
      async () => {
        if (++n < 3) throw busy();
        return 'sent';
      },
      { pollMs: 1 },
    ),
    'sent',
  );
  assert.equal(n, 3);
  // Past the bound, the refusal becomes a coded build reason (infrastructure).
  const late = await sendWhenFree(
    async () => {
      throw busy();
    },
    { pollMs: 1, boundMs: 5 },
  ).catch((e: unknown) => String(e));
  assert.match(late, /^Error: Plan request refused \(request_open\)/);
  assert.equal(infrastructureStop(late), true);
  // Stop ends the wait at once.
  let tries = 0;
  await sendWhenFree(
    async () => {
      tries++;
      throw busy();
    },
    { pollMs: 1, stopped: () => true },
  ).catch(() => {});
  assert.equal(tries, 1);
});

const setInputCap = (
  s: { db: { pool: { query: Function } }; conn: { id: string } },
  n: number,
) =>
  s.db.pool.query(
    `update plan_connections set settings = jsonb_set(settings, '{caps,responses,max_input_chars}', to_jsonb($2::int))
      where id = $1`,
    [s.conn.id, n],
  );

test('third review L-1: Start needs an input cap that fits the first builder request; one that refuses it before the roles wrote anything stops the run', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const bench = await loadRecipeBenchmark('p15-small-signup-v5');
  const floor = firstBuilderInputFloor(bench);
  await setInputCap(s, floor - 1);
  await rejects(
    'INVALID_TRANSITION',
    s.start('p15-small-signup-v5'),
    /per-request input cap \(\d+ characters\) is smaller than this benchmark needs \(at least \d+: its first builder request/,
  );
  // At the floor, Start is allowed; the real first request is larger, so admission refuses it.
  await setInputCap(s, floor);
  const q = await s.start('p15-small-signup-v5');
  const sent = s.fake.responseRequests.length;
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'stopped', done.reason ?? '');
  assert.deepEqual(
    done.attempts.map((a) => a.state),
    ['invalid', 'invalid'],
  );
  assert.match(done.attempts[0]!.reason!, /input_cap_before_roles/);
  assert.equal(s.fake.responseRequests.length, sent, 'nothing was sent');
});

test('third review L-1: an input cap lowered during the run is a setting change, never a model failure', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  let calls = 0;
  s.answer.before = async () => {
    // After the builder's request, the owner lowers the cap below the reviewer's input.
    if (++calls === 1) await setInputCap(s, 1000);
  };
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'stopped', done.reason ?? '');
  assert.deepEqual(
    done.attempts.map((a) => a.state),
    ['invalid'],
  );
  assert.match(done.attempts[0]!.reason!, /input_cap_changed/);
  assert.match(
    done.reason!,
    /input cap was lowered from \d+ to 1000 characters.*\(at least \d+ characters for this benchmark\)/,
  );
  // Review 4 N-1: the record says which cap the result ran under.
  assert.equal(done.max_input_chars, SETTINGS.caps.responses.max_input_chars);
  // An input-cap refusal with the cap unchanged, after the roles wrote, is the roles' work.
  const refused = refusalError(
    new ContractError(
      'ACCESS_DENIED',
      'This plan request is not admitted.',
      ['too large'],
      [{ code: 'cap_reached', text: 'too large' }],
    ),
  );
  assert.equal(infrastructureStop(String(refused)), false);
});

test('third review N-2: the ChatGPT plan refusing the model reaches a build as model_refused and fails the attempt', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await s.start('p15-small-signup-v5');
  s.answer.refuseModel = true;
  const done = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(done.state, 'not_qualified', done.reason ?? '');
  assert.deepEqual(
    done.attempts.map((a) => a.state),
    ['failed'],
  );
  assert.match(done.attempts[0]!.reason!, /Role stopped: failed model_refused/);
});

test('ADR-0141: a series starts the next build size only after the one before it qualifies, as its owner', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await startRecipeQualification(s.store, owner, s.ws.id, s.conn.id, {
    benchmark_id: 'p15-small-signup-v5',
    model_id: 'm',
    then: ['p14-larger-ledgercheck-v6'],
  });
  assert.deepEqual(q.queued, ['p14-larger-ledgercheck-v6']);
  assert.equal(q.queue_note, null);
  const web = await s.run(q.id);
  assert.deepEqual(s.errors, []);
  assert.equal(web.state, 'qualified', web.reason ?? '');
  assert.equal(web.queue_note, null);
  const list = await s.store.listRecipeQualifications(
    owner,
    s.ws.id,
    s.conn.id,
  );
  const next = list.find((r) => r.id !== q.id)!;
  assert.equal(next.benchmark_id, 'p14-larger-ledgercheck-v6');
  assert.equal(next.state, 'running');
  assert.equal(next.recipe, 'python-build/1');
  assert.equal(next.created_by, owner.actorId);
  assert.equal(next.attempts_needed, 3);
  assert.equal(next.builder_prompt_sha256, web.builder_prompt_sha256);
  assert.deepEqual(next.queued, []);
  s.answer.id = 'p14-larger-ledgercheck-v6';
  const larger = await s.run(next.id);
  assert.deepEqual(s.errors, []);
  assert.equal(larger.state, 'qualified', larger.reason ?? '');
  assert.equal(
    (await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id)).length,
    2,
    'nothing more was queued',
  );
});

test('ADR-0141: a failed size ends the series; nothing after it starts', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  s.answer.reviewer = 'block';
  const q = await startRecipeQualification(s.store, owner, s.ws.id, s.conn.id, {
    benchmark_id: 'p15-small-signup-v5',
    model_id: 'm',
    then: ['p14-larger-ledgercheck-v6'],
  });
  const done = await s.run(q.id);
  assert.equal(done.state, 'not_qualified', done.reason ?? '');
  assert.deepEqual(done.queued, ['p14-larger-ledgercheck-v6']);
  assert.equal(
    (await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id)).length,
    1,
  );
});

test('ADR-0141: the next size runs Start’s checks, and a refusal is kept on the finished record', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await startRecipeQualification(s.store, owner, s.ws.id, s.conn.id, {
    benchmark_id: 'p15-small-signup-v5',
    model_id: 'm',
    then: ['p14-larger-ledgercheck-v6', 'p14-larger-ledgercheck-v5'],
  });
  assert.equal((await s.store.leaseRecipeQualification('a', 60_000))?.id, q.id);
  // The builder qualification is withdrawn while the series runs.
  await s.db.pool.query(
    "delete from plan_qualifications where connection_id = $1 and task_class = 'patch_build'",
    [s.conn.id],
  );
  for (let i = 0; i < 3; i++) {
    const next = await s.store.nextRecipeAttempt(q.id, 'a', 4);
    assert.equal(next.kind, 'attempt');
    if (next.kind !== 'attempt') return;
    assert.ok(
      await s.store.finishRecipeAttempt(next.attempt_id, 'a', {
        state: 'passed',
        reason: 'Passed.',
        repairs: 0,
        result: null,
      }),
    );
  }
  assert.deepEqual(await s.store.nextRecipeAttempt(q.id, 'a', 4), {
    kind: 'end',
  });
  const done = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  assert.equal(done.state, 'qualified');
  assert.match(
    done.queue_note ?? '',
    /^p14-larger-ledgercheck-v6 did not start: .*isn't qualified as the builder/,
  );
  assert.equal(
    (await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id)).length,
    1,
    'nothing else started',
  );
});

test('ADR-0141: a series holds only label-lifting benchmarks, each once', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const series = (benchmark_id: string, then: string[]) =>
    startRecipeQualification(s.store, owner, s.ws.id, s.conn.id, {
      benchmark_id,
      model_id: 'm',
      then,
    });
  await rejects(
    'INVALID_CONTRACT',
    series('p15-small-signup-v5', [AI_RUN_TASK_IDS[0]!]),
    /lifts no build label/,
  );
  await rejects(
    'INVALID_CONTRACT',
    series('p14-xl-v1', ['p15-small-signup-v5']),
    /p14-xl-v1 lifts no build label/,
  );
  await rejects(
    'INVALID_CONTRACT',
    series('p15-small-signup-v5', ['p15-small-signup-v5']),
    /each benchmark once/,
  );
  await assert.rejects(
    series('p15-small-signup-v5', [
      'p14-larger-ledgercheck-v5',
      'p14-larger-ledgercheck-v6',
      'p14-small-wordtally-v5',
      'p14-xl-v1',
    ]),
  );
  assert.deepEqual(
    await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id),
    [],
  );
});

/** Runs a leased qualification's attempts by hand, each passed, until the record ends. */
async function passByHand(
  s: NonNullable<Awaited<ReturnType<typeof setup>>>,
  id: string,
) {
  assert.equal((await s.store.leaseRecipeQualification('a', 60_000))?.id, id);
  for (;;) {
    const next = await s.store.nextRecipeAttempt(id, 'a', 4);
    if (next.kind !== 'attempt') return next;
    assert.ok(
      await s.store.finishRecipeAttempt(next.attempt_id, 'a', {
        state: 'passed',
        reason: 'Passed.',
        repairs: 0,
        result: null,
      }),
    );
  }
}

const series = (
  s: NonNullable<Awaited<ReturnType<typeof setup>>>,
  then: string[] = ['p14-larger-ledgercheck-v6'],
) =>
  startRecipeQualification(s.store, owner, s.ws.id, s.conn.id, {
    benchmark_id: 'p15-small-signup-v5',
    model_id: 'm',
    then,
  });

test('ADR-0141 review 1 L-2: Stop on a running series record ends the series; nothing after it starts', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await series(s);
  const stopped = await s.store.stopRecipeQualification(owner, s.ws.id, q.id, {
    expected_version: q.version,
  });
  assert.equal(stopped.state, 'stopped');
  assert.deepEqual(stopped.queued, ['p14-larger-ledgercheck-v6']);
  assert.equal(await s.store.leaseRecipeQualification('a', 60_000), null);
  assert.equal(
    (await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id)).length,
    1,
    'nothing else started',
  );
});

test('ADR-0141 review 1 M-1: Stop on a size that already qualified stops the next size of its series', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await series(s, [
    'p14-larger-ledgercheck-v6',
    'p14-larger-ledgercheck-v5',
  ]);
  assert.deepEqual(await passByHand(s, q.id), { kind: 'end' });
  const first = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  assert.equal(first.state, 'qualified');
  // The page still shows the first size running and sends Stop for it.
  const stopped = await s.store.stopRecipeQualification(owner, s.ws.id, q.id, {
    expected_version: q.version,
  });
  assert.notEqual(stopped.id, q.id);
  assert.equal(stopped.benchmark_id, 'p14-larger-ledgercheck-v6');
  assert.equal(stopped.state, 'stopped');
  assert.deepEqual(stopped.queued, ['p14-larger-ledgercheck-v5']);
  const after = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  assert.equal(
    after.state,
    'qualified',
    'the size that qualified stays qualified',
  );
  assert.equal(
    (await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id)).length,
    2,
    'the third size never started',
  );
  // With nothing of the series running, Stop says so.
  await rejects(
    'INVALID_TRANSITION',
    s.store.stopRecipeQualification(owner, s.ws.id, q.id, {
      expected_version: after.version,
    }),
    /already ended/,
  );
});

test('ADR-0141 review 1 L-2: a series out of daily cap room stops; the next size does not start', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  const q = await series(s);
  await s.db.pool.query(
    `update plan_connections set settings = jsonb_set(settings, '{caps,shared,max_model_requests_per_day}', to_jsonb(1))
      where id = $1`,
    [s.conn.id],
  );
  assert.deepEqual(await passByHand(s, q.id), { kind: 'end' });
  const done = await s.store.getRecipeQualification(owner, s.ws.id, q.id);
  assert.equal(done.state, 'stopped', done.reason ?? '');
  assert.match(done.reason ?? '', /daily request cap/);
  assert.equal(
    (await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id)).length,
    1,
    'nothing else started',
  );
});

test('ADR-0141 review 1 L-1: Start refuses a series whose later size needs more input than the cap', async (t) => {
  const s = await setup(t);
  if (!s) return;
  await s.qualifyRoles();
  // Today's floors all fit the default cap, so a later size's floor is bound above it by hand.
  const ref = await s.start('p15-small-signup-v5');
  await s.store.stopRecipeQualification(owner, s.ws.id, ref.id, {
    expected_version: ref.version,
  });
  const cap = SETTINGS.caps.responses.max_input_chars;
  const bound = {
    recipe: ref.recipe,
    attempts_needed: ref.attempts_needed,
    freeze_sha256: ref.freeze_sha256,
    builder_prompt_sha256: ref.builder_prompt_sha256,
    reviewer_prompt_sha256: ref.reviewer_prompt_sha256,
    min_input_chars: 1,
  };
  await rejects(
    'INVALID_TRANSITION',
    s.store.startRecipeQualification(
      owner,
      s.ws.id,
      s.conn.id,
      {
        benchmark_id: 'p15-small-signup-v5',
        model_id: 'm',
        then: ['p14-larger-ledgercheck-v6'],
      },
      {
        ...bound,
        queued: [
          {
            ...bound,
            benchmark_id: 'p14-larger-ledgercheck-v6',
            recipe: 'python-build/1',
            min_input_chars: cap + 1,
          },
        ],
      },
    ),
    new RegExp(
      `p14-larger-ledgercheck-v6, later in this series, needs \\(at least ${cap + 1}\\)`,
    ),
  );
  assert.equal(
    (await s.store.listRecipeQualifications(owner, s.ws.id, s.conn.id)).length,
    1,
    'only the stopped reference record',
  );
});
