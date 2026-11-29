// ADR-0105 (B1): the rules behind "Qualify building" and the Build page's web note. The server
// decides each start; these say why first, in its words.
import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type {
  PlanQualification,
  RecipeBenchmarkOffers,
  RecipeQualificationRecord,
} from '@creator/contracts';
import { loadWeb } from './web-module.js';

type Offer = RecipeBenchmarkOffers['benchmarks'][number];
const m = (await loadWeb('build-qualification.ts')) as {
  startBlockers: (i: {
    allowedTasks: readonly string[];
    allowedData: readonly string[];
    verified: readonly string[];
    qualifications: readonly PlanQualification[];
    records: readonly RecipeQualificationRecord[];
    model: string;
    offer: Offer;
  }) => string[];
  startPacket: (o: Offer, model: string, fixture: boolean) => string[];
  webBuildNote: (
    r: readonly RecipeQualificationRecord[],
    roles: { connection_id: string; model_id: string },
    prompts: RecipeBenchmarkOffers['role_prompts'] | null,
  ) => { qualified: boolean; text: string };
  recordLine: (
    r: RecipeQualificationRecord,
    p: RecipeBenchmarkOffers['role_prompts'] | null,
  ) => string;
  largerPythonQualified: (
    r: readonly RecipeQualificationRecord[],
    roles: { connection_id: string; model_id: string },
    prompts: RecipeBenchmarkOffers['role_prompts'] | null,
  ) => boolean;
  pythonBuildNote: (
    route:
      | { kind: 'roles'; model_id: string; qualified: boolean }
      | { kind: 'codex' | 'broker' },
    cases: number,
  ) => string | null;
  BUILD_SIZES: readonly Size[];
  sizeStatus: (
    size: Size,
    input: {
      records: readonly RecipeQualificationRecord[];
      prompts: RecipeBenchmarkOffers['role_prompts'] | null;
      model: string;
      qualifications: readonly PlanQualification[];
    },
  ) => { state: string; text: string; raw?: string };
  lastRunSummary: (
    records: readonly RecipeQualificationRecord[],
    model: string,
    prompts: RecipeBenchmarkOffers['role_prompts'] | null,
  ) => {
    title: string;
    lines: { label: string; ok: boolean; text: string }[];
    requests: string;
    next: string;
    raw: string[];
  } | null;
  seriesOffers: (
    statuses: ReadonlyMap<string, { state: string; text: string }>,
    offers: readonly Offer[],
  ) => { size: Size; offer: Offer }[];
  seriesPacket: (
    plan: readonly { size: Size; offer: Offer }[],
    model: string,
    fixture: boolean,
    requestsLeft: number | null,
  ) => string[];
  benchmarkUse: (o: Offer) => string;
  plainStop: (
    state: RecipeQualificationRecord['state'],
    reason: string | null,
  ) => { cause: string; aboutModel: boolean; next: string };
};
type Size = {
  key: string;
  label: string;
  recipe: string;
  benchmark: string | null;
};

const prompts = {
  builder_prompt_sha256: 'b'.repeat(64),
  reviewer_prompt_sha256: 'c'.repeat(64),
};
const conn = randomUUID();
const offer: Offer = {
  id: 'p15-small-signup-v5',
  recipe: 'static-web/1',
  scale: 'small',
  label: 'Web page: a sign-up form',
  copied_from: 'p15-small-signup-v4',
  attempts: 3,
  caps: {
    max_repairs: 1,
    max_calls: 4,
    max_output_tokens: 8000,
    timeout_ms: 120000,
  },
  typical_requests: 2,
  extended_cases: 0,
  attempt_deadline_ms: 3600000,
  min_input_chars: 0,
  answer_wrapping: 'one_json_fence',
  max_requests: 24,
  freeze_problems: [],
};
const role = (task_class: string): PlanQualification =>
  ({
    id: randomUUID(),
    connection_id: conn,
    model_id: 'm',
    task_class,
    state: 'qualified',
    prompt_current: true,
    created_at: '2026-11-14T00:00:00.000Z',
    decided_at: '2026-11-14T00:00:00.000Z',
  }) as unknown as PlanQualification;
const record = (
  over: Partial<RecipeQualificationRecord> = {},
): RecipeQualificationRecord => ({
  id: randomUUID(),
  workspace_id: randomUUID(),
  connection_id: conn,
  recipe: 'static-web/1',
  benchmark_id: 'p15-small-signup-v5',
  model_id: 'm',
  ...prompts,
  freeze_sha256: 'd'.repeat(64),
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
  version: 5,
  created_by: randomUUID(),
  created_at: '2026-11-14T10:00:00.000Z',
  finished_at: '2026-11-14T10:20:00.000Z',
  ...over,
});
const input = {
  allowedTasks: ['patch_build', 'independent_review'],
  allowedData: ['synthetic'],
  verified: ['m'],
  qualifications: [role('patch_build'), role('independent_review')],
  records: [] as RecipeQualificationRecord[],
  model: 'm',
  offer,
};

test('a build qualification may start only with both roles qualified, the freeze intact and nothing running', () => {
  assert.deepEqual(m.startBlockers(input), []);
  assert.match(
    m
      .startBlockers({ ...input, qualifications: [role('patch_build')] })
      .join(' '),
    /isn't qualified as the reviewer yet: qualify it with t12-reviewer-v3/,
  );
  assert.match(
    m
      .startBlockers({
        ...input,
        qualifications: [
          { ...role('patch_build'), prompt_current: false },
          role('independent_review'),
        ],
      })
      .join(' '),
    /isn't qualified as the builder/,
  );
  assert.match(
    m.startBlockers({ ...input, verified: [] }).join(' '),
    /Verify a model/,
  );
  assert.match(
    m.startBlockers({ ...input, allowedTasks: ['patch_build'] }).join(' '),
    /doesn't allow the reviewer/,
  );
  assert.match(
    m
      .startBlockers({
        ...input,
        offer: { ...offer, freeze_problems: ['x changed'] },
      })
      .join(' '),
    /can't run: x changed/,
  );
  assert.match(
    m
      .startBlockers({
        ...input,
        records: [record({ state: 'running', passed: 0 })],
      })
      .join(' '),
    /already running/,
  );
});

test('the start packet states the attempts, the request bound and the cost before anything is sent', () => {
  const real = m.startPacket(offer, 'm', false).join(' ');
  assert.match(real, /3 builds/);
  assert.match(real, /up to 4 \(1 repair round\)/);
  assert.match(real, /most it can use is 24 requests/);
  assert.match(real, /\$0 on the plan/);
  assert.match(m.startPacket(offer, 'm', true).join(' '), /fixture/);
  // Re-review L-3: the packet says to keep the connection free while it runs.
  assert.match(real, /Keep other work off this connection/);
});

test("the Build note says qualified only for a non-fixture pass on these roles and today's prompts", () => {
  const roles = { connection_id: conn, model_id: 'm' };
  assert.equal(m.webBuildNote([record()], roles, prompts).qualified, true);
  for (const r of [
    record({ fixture: true }),
    record({ state: 'not_qualified', passed: 1 }),
    record({ model_id: 'other' }),
    record({ builder_prompt_sha256: 'e'.repeat(64) }),
  ])
    assert.equal(m.webBuildNote([r], roles, prompts).qualified, false);
  assert.equal(m.webBuildNote([record()], roles, null).qualified, false);
  assert.match(
    m.webBuildNote([record({ state: 'running', passed: 1 })], roles, prompts)
      .text,
    /running .*1 of 3 passed so far/,
  );
  assert.match(
    m.recordLine(record({ reviewer_prompt_sha256: 'e'.repeat(64) }), prompts),
    /older role prompts/,
  );
  assert.match(
    m.recordLine(record({ source: 'imported' }), prompts),
    /recorded before the app/,
  );
  // Review 4 N-1: the line names the input cap the result ran under.
  assert.match(m.recordLine(record({}), prompts), /input cap 64000 characters/);
});

test('ADR-0112 review L-2: the Build note says when a Python package will or may be a trial', () => {
  const roles = { connection_id: conn, model_id: 'm' };
  const larger = (over: Partial<RecipeQualificationRecord> = {}) =>
    record({
      recipe: 'python-build/1',
      benchmark_id: 'p14-larger-ledgercheck-v5',
      ...over,
    });
  assert.equal(m.largerPythonQualified([larger()], roles, prompts), true);
  for (const r of [
    record(),
    larger({ benchmark_id: 'p14-small-wordtally-v5' }),
    larger({ fixture: true }),
    larger({ model_id: 'other' }),
    larger({ builder_prompt_sha256: 'e'.repeat(64) }),
  ])
    assert.equal(m.largerPythonQualified([r], roles, prompts), false);
  assert.equal(m.largerPythonQualified([larger()], roles, null), false);
  assert.equal(
    m.pythonBuildNote({ kind: 'roles', model_id: 'm', qualified: true }, 22),
    null,
  );
  assert.match(
    m.pythonBuildNote({ kind: 'roles', model_id: 'm', qualified: false }, 22)!,
    /froze 22 cases, so its package will be an unqualified trial: m is not yet qualified for larger Python programs/,
  );
  assert.match(
    m.pythonBuildNote({ kind: 'roles', model_id: 'm', qualified: false }, 10)!,
    /^If the package has more than one Python file/,
  );
  assert.match(
    m.pythonBuildNote({ kind: 'codex' }, 3)!,
    /the Codex builder\) has no build qualification/,
  );
  assert.match(
    m.pythonBuildNote({ kind: 'broker' }, 12)!,
    /will be an unqualified trial: this route \(the pay-per-use broker\)/,
  );
  // Review N-3: a small Python record on older prompts never lifted a label, so it does not say so.
  assert.doesNotMatch(
    m.recordLine(
      larger({
        benchmark_id: 'p14-small-wordtally-v5',
        reviewer_prompt_sha256: 'e'.repeat(64),
      }),
      prompts,
    ),
    /no longer lifts/,
  );
  assert.match(
    m.recordLine(larger({ reviewer_prompt_sha256: 'e'.repeat(64) }), prompts),
    /no longer lifts the trial label/,
  );
});

test('ADR-0141: each build size says where it stands, by the rule the build labels use', () => {
  const sizes = new Map(m.BUILD_SIZES.map((x) => [x.key, x]));
  const web = sizes.get('web')!;
  const larger = sizes.get('larger_python')!;
  const small = sizes.get('small_python')!;
  const base = {
    records: [] as RecipeQualificationRecord[],
    prompts,
    model: 'm',
    qualifications: [role('patch_build'), role('independent_review')],
  };
  const st = (size: Size, over: Partial<typeof base> = {}) =>
    m.sizeStatus(size, { ...base, ...over });
  assert.equal(st(small).state, 'ready');
  assert.equal(
    st(small, { qualifications: [role('patch_build')] }).state,
    'needs_roles',
  );
  assert.equal(st(web).state, 'not_yet');
  assert.equal(st(web, { records: [record()] }).state, 'qualified');
  // A web pass says nothing about larger Python builds, and a v5 larger pass counts as v6 does.
  assert.equal(st(larger, { records: [record()] }).state, 'not_yet');
  for (const id of ['p14-larger-ledgercheck-v5', 'p14-larger-ledgercheck-v6'])
    assert.equal(
      st(larger, {
        records: [record({ recipe: 'python-build/1', benchmark_id: id })],
      }).state,
      'qualified',
    );
  // p14-xl-v1 and the small benchmark lift no label, so they qualify no size.
  for (const id of ['p14-xl-v1', 'p14-small-wordtally-v5'])
    assert.equal(
      st(larger, {
        records: [record({ recipe: 'python-build/1', benchmark_id: id })],
      }).state,
      'not_yet',
    );
  assert.equal(
    st(web, { records: [record({ builder_prompt_sha256: 'e'.repeat(64) })] })
      .state,
    'older_prompts',
  );
  assert.equal(
    st(web, { records: [record({ fixture: true })] }).state,
    'fixture',
  );
  assert.equal(
    st(web, { records: [record({ model_id: 'other' })] }).state,
    'not_yet',
  );
  assert.match(
    st(web, {
      records: [
        record({
          state: 'not_qualified',
          passed: 1,
          reason: 'Attempt 2 failed.',
        }),
      ],
    }).text,
    /last try \(p15-small-signup-v5, .*\) did not qualify, because a build did not meet the pass bars/,
  );
  assert.equal(
    st(web, { records: [record({ state: 'running', passed: 1 })] }).state,
    'running',
  );
  // ADR-0141: a size queued behind the running one says so.
  assert.match(
    st(web, {
      records: [
        record({
          state: 'running',
          recipe: 'python-build/1',
          benchmark_id: 'p14-larger-ledgercheck-v6',
          queued: ['p15-small-signup-v5'],
        }),
      ],
    }).text,
    /^Queued: starts by itself after p14-larger-ledgercheck-v6/,
  );
});

test('ADR-0141: "Qualify for all build sizes" runs only the sizes that need it, larger Python first, and states the most it can use against the cap', () => {
  const ledger: Offer = {
    ...offer,
    id: 'p14-larger-ledgercheck-v6',
    recipe: 'python-build/1',
    scale: 'larger',
    label: 'Python program, larger',
    max_requests: 36,
  };
  const offers = [offer, ledger];
  const statuses = (web: string, larger: string) =>
    new Map([
      ['small_python', { state: 'ready', text: '' }],
      ['web', { state: web, text: '' }],
      ['larger_python', { state: larger, text: '' }],
    ]);
  assert.deepEqual(
    m
      .seriesOffers(statuses('not_yet', 'older_prompts'), offers)
      .map((p) => p.offer.id),
    ['p14-larger-ledgercheck-v6', 'p15-small-signup-v5'],
  );
  for (const done of ['qualified', 'running', 'queued', 'fixture'])
    assert.deepEqual(
      m.seriesOffers(statuses(done, 'not_yet'), offers).map((p) => p.offer.id),
      ['p14-larger-ledgercheck-v6'],
    );
  const plan = m.seriesOffers(statuses('not_yet', 'not_yet'), offers);
  const fits = m.seriesPacket(plan, 'm', false, 100).join(' ');
  assert.match(fits, /2 qualifications, one after another/);
  assert.match(fits, /at most 60 \(36 \+ 24\)/);
  assert.match(fits, /Usually about 12 plan requests/);
  assert.match(
    fits,
    /room for 100 more requests, so even the most it can use fits/,
  );
  assert.match(fits, /first that does not qualify ends the series/);
  const tight = m.seriesPacket(plan, 'm', false, 40).join(' ');
  assert.match(
    tight,
    /room for 40 more requests, fewer than the most it can use/,
  );
  assert.doesNotMatch(
    m.seriesPacket(plan.slice(0, 1), 'm', true, null).join(' '),
    /one after another|daily cap has room/,
  );
  assert.match(m.seriesPacket(plan, 'm', true, null).join(' '), /fixture/);
});

test('ADR-0141: More benchmarks says what each one is for', () => {
  assert.match(
    m.benchmarkUse({ ...offer, id: 'ai-run-loans-v1' } as Offer),
    /thesis AI-only run/,
  );
  assert.match(
    m.benchmarkUse({ ...offer, id: 'p14-xl-v1' } as Offer),
    /lifts no build label/,
  );
  assert.match(
    m.benchmarkUse({ ...offer, id: 'p14-larger-ledgercheck-v5' } as Offer),
    /also counts for larger Python/,
  );
});

// The browser-missing stop Jordan saw on November 29, in the studio's words.
const BROWSER_STOP =
  'Attempt 1 stopped twice before a verdict (the frozen rules allow one replacement): Stopped before a verdict (infrastructure): Error: The worker did not finish check A1 (blocked: Missing isolation capability: reviewed headless browser 156.0.8078.47. Run install_browser.py in WSL (see docs/STATIC_WEB_RECIPE.md).; execution acc64ad3)';
const attempt = (requests: number) =>
  ({
    id: randomUUID(),
    requests,
  }) as unknown as RecipeQualificationRecord['attempts'][number];

test('A size that stopped on setup says why in plain words and keeps the raw reason for details', () => {
  const web = m.BUILD_SIZES.find((x) => x.key === 'web')!;
  const st = m.sizeStatus(web, {
    records: [record({ state: 'stopped', passed: 0, reason: BROWSER_STOP })],
    prompts,
    model: 'm',
    qualifications: [role('patch_build'), role('independent_review')],
  });
  assert.equal(st.state, 'not_yet');
  assert.match(
    st.text,
    /stopped before a verdict, because the browser the studio checks web pages with is not set up in WSL/,
  );
  assert.match(st.text, /says nothing about the model/);
  assert.doesNotMatch(st.text, /isolation capability|execution acc64ad3/);
  assert.equal(st.raw, BROWSER_STOP);
});

test('ADR-0141: the last series says which sizes passed, which stopped and why, the requests it used, and the next step', () => {
  const larger = record({
    recipe: 'python-build/1',
    benchmark_id: 'p14-larger-ledgercheck-v6',
    created_at: '2026-11-29T04:00:00.000Z',
    attempts: [attempt(2), attempt(3), attempt(2)],
  });
  const web = record({
    state: 'stopped',
    passed: 0,
    reason: BROWSER_STOP,
    follows: larger.id,
    created_at: '2026-11-29T05:00:00.000Z',
    attempts: [attempt(2), attempt(2)],
  });
  // An older single run of another model, and an older run of this one, are not part of it.
  const older = record({ created_at: '2026-11-20T00:00:00.000Z' });
  const other = record({
    model_id: 'other',
    created_at: '2026-11-29T06:00:00.000Z',
  });
  const s = m.lastRunSummary([web, older, other, larger], 'm', prompts)!;
  assert.match(
    s.title,
    /Qualify for all build sizes.*started 2026-11-29 04:00 UTC/,
  );
  assert.deepEqual(
    s.lines.map((l) => [l.label, l.ok]),
    [
      ['Larger Python programs', true],
      ['Web pages', false],
    ],
  );
  assert.match(s.lines[0]!.text, /qualified \(3 of 3 builds passed\)/);
  assert.match(
    s.lines[1]!.text,
    /stopped before a verdict, because the browser .* not set up in WSL on this computer\. This says nothing about the model/,
  );
  assert.match(s.requests, /used 11 plan requests \(\$0 on the plan/);
  assert.match(
    s.next,
    /Set up the web browser in WSL .*STATIC_WEB_RECIPE\.md.*then press Qualify/,
  );
  assert.deepEqual(s.raw, [`p15-small-signup-v5: ${BROWSER_STOP}`]);
  // Nothing is summarised while a qualification runs; the running row says where it stands.
  assert.equal(
    m.lastRunSummary([larger, { ...web, state: 'running' }], 'm', prompts),
    null,
  );
  assert.equal(m.lastRunSummary([], 'm', prompts), null);
});

test('ADR-0141: a series that failed on the model, or whose next size could not start, says so', () => {
  const failed = record({
    recipe: 'python-build/1',
    benchmark_id: 'p14-larger-ledgercheck-v6',
    state: 'not_qualified',
    passed: 1,
    reason: 'Attempt 2 failed: The build did not verify: repair limit.',
    queued: ['p15-small-signup-v5'],
  });
  const f = m.lastRunSummary([failed], 'm', prompts)!;
  assert.match(
    f.lines[0]!.text,
    /did not qualify, because a build did not meet the pass bars, which counts against the model \(1 of 3/,
  );
  assert.deepEqual(f.lines[1], {
    label: 'Web pages',
    ok: false,
    text: 'did not run, because the series ended before it.',
  });
  assert.match(f.next, /Nothing to fix: this is a result about the model/);
  assert.match(f.requests, /No plan requests/);
  const note =
    "p15-small-signup-v5 did not start: This build qualification can't start yet. The connection's daily request cap leaves room for 1 more request, and a build needs at least 2.";
  const capped = m.lastRunSummary(
    [
      record({
        recipe: 'python-build/1',
        benchmark_id: 'p14-larger-ledgercheck-v6',
        queued: ['p15-small-signup-v5'],
        queue_note: note,
        fixture: true,
        attempts: [attempt(1)],
      }),
    ],
    'm',
    prompts,
  )!;
  assert.equal(
    capped.lines[1]!.text,
    'did not start, because today’s daily request cap ran out.',
  );
  assert.match(capped.next, /when the cap has room/);
  assert.match(capped.requests, /1 plan request on this fixture connection/);
  assert.deepEqual(capped.raw, [note]);
  // One size qualified on its own: nothing left to do.
  const one = m.lastRunSummary([record()], 'm', prompts)!;
  assert.match(one.title, /^Last qualification run/);
  assert.match(one.next, /Nothing to do: this size is qualified/);
});

// Review 1 L-2: every stop cause, in the studio's own words (connection-store.ts #recipeRoom,
// recipe-qualification-store.ts, build.ts, bridge.py), alone and wrapped by a twice-stopped
// attempt, so the order of the causes is checked too.
const twice = (inner: string) =>
  `Attempt 2 stopped twice before a verdict (the frozen rules allow one replacement): Stopped before a verdict (infrastructure): ${inner}`;
const STOPS: [string, RegExp, RegExp][] = [
  [BROWSER_STOP, /browser .* not set up in WSL/, /install_browser\.py/],
  [
    twice(
      'Error: The worker did not finish check A2 (blocked: Missing isolation capability: bwrap)',
    ),
    /tool the studio’s worker needs is not installed/,
    /LOCAL_DEVELOPMENT\.md/,
  ],
  [
    twice('Error: The worker did not finish check A1 (timeout)'),
    /worker could not run the checks/,
    /worker runs in WSL/,
  ],
  [
    'The worker could not finish the package re-check (infrastructure); no verdict.',
    /worker could not run the checks/,
    /worker runs in WSL/,
  ],
  [
    'Stopped by the owner before a verdict.',
    /you pressed Stop/,
    /when you want/,
  ],
  ['Stopped by the owner.', /you pressed Stop/, /when you want/],
  [
    "Stopped before attempt 3, which was not started: the connection's daily request cap leaves room for 1 more request, and a build needs at least 2. Start it again when the cap has room.",
    /daily request cap ran out/,
    /when the cap has room/,
  ],
  [
    'Stopped before attempt 2, which was not started: an earlier plan request on this connection has an unknown outcome; settle it, then start the qualification again.',
    /unknown outcome/,
    /Settle that request/,
  ],
  [
    'Stopped before attempt 2, which was not started: a plan request on this connection has been running past its time limit (the studio may have stopped during it); settle it, then start the qualification again.',
    /unknown outcome/,
    /Settle that request/,
  ],
  [
    "Stopped before attempt 2, which was not started: the connection's per-request input cap was lowered from 60000 to 20000 characters since the start. Start the qualification again with the cap you want it to run under (at least 40000 characters for this benchmark).",
    /input cap is smaller .* or changed during the run/,
    /Set the input cap/,
  ],
  [
    twice(
      'The studio stopped during this attempt, before a verdict; nothing was re-sent.',
    ),
    /studio closed while it was building/,
    /Press Qualify again/,
  ],
  [
    twice(
      'Error: Plan roles are not ready: m is not qualified as the builder.',
    ),
    /builder or reviewer was not ready/,
    /qualifications above/,
  ],
  [
    twice('Error: Role stopped: failed auth_required'),
    /got no answer \(a sign-in, usage limit or outage\)/,
    /Check the connection/,
  ],
  [
    twice(
      'Error: Plan request refused (signed_out): the plan sign-in expired.',
    ),
    /got no answer/,
    /Check the connection/,
  ],
  [
    "Stopped before attempt 1, which was not started: the connection can't take requests now: the plan sign-in expired. Start the qualification again once that is resolved.",
    /got no answer/,
    /Check the connection/,
  ],
  [
    'Something new the page has not heard of.',
    /something outside the model stopped it/,
    /Read the details, fix what they name/,
  ],
];

test('review 1 L-2: each studio stop reason gets its plain cause and next step, and says nothing about the model', () => {
  for (const [reason, cause, next] of STOPS) {
    const p = m.plainStop('stopped', reason);
    assert.match(p.cause, cause, reason);
    assert.match(p.next, next, reason);
    assert.equal(p.aboutModel, false, reason);
  }
  assert.equal(
    m.plainStop('not_qualified', 'Attempt 1 failed: x').aboutModel,
    true,
  );
  assert.match(
    m.plainStop('stopped', null).cause,
    /something outside the model/,
  );
});

test('review 1 M-1: a stress test or thesis task is not summarised as a build size', () => {
  const size = record({
    recipe: 'python-build/1',
    benchmark_id: 'p14-larger-ledgercheck-v6',
    state: 'stopped',
    passed: 0,
    reason: 'Stopped by the owner.',
    created_at: '2026-11-28T00:00:00.000Z',
  });
  const later = [
    record({
      recipe: 'python-build/1',
      benchmark_id: 'p14-xl-v1',
      created_at: '2026-11-29T00:00:00.000Z',
    }),
    record({
      recipe: 'python-build/1',
      benchmark_id: 'ai-run-loans-v1',
      state: 'not_qualified',
      passed: 0,
      reason: 'Attempt 1 failed: x',
      created_at: '2026-11-29T01:00:00.000Z',
    }),
  ];
  const s = m.lastRunSummary([size, ...later], 'm', prompts)!;
  assert.deepEqual(
    s.lines.map((l) => l.label),
    ['Larger Python programs'],
  );
  assert.match(s.lines[0]!.text, /you pressed Stop/);
  // With only non-size runs there is nothing to summarise; the size rows say where each stands.
  assert.equal(m.lastRunSummary(later, 'm', prompts), null);
  // An older larger benchmark version still counts as the larger Python size.
  assert.equal(
    m.lastRunSummary(
      [
        record({
          recipe: 'python-build/1',
          benchmark_id: 'p14-larger-ledgercheck-v5',
        }),
      ],
      'm',
      prompts,
    )!.lines[0]!.label,
    'Larger Python programs',
  );
});

test('review 1 L-1: a pass on older prompts or a fixture connection agrees with the size row', () => {
  const old = m.lastRunSummary(
    [record({ builder_prompt_sha256: 'e'.repeat(64) })],
    'm',
    prompts,
  )!;
  assert.equal(old.lines[0]!.ok, false);
  assert.match(
    old.lines[0]!.text,
    /older role prompts, so it no longer counts/,
  );
  assert.match(old.next, /Qualify again/);
  const fx = m.lastRunSummary([record({ fixture: true })], 'm', prompts)!;
  assert.match(
    fx.lines[0]!.text,
    /fixture connection, .* stay unqualified trials/,
  );
  assert.match(fx.next, /never lifts the label/);
  assert.doesNotMatch(fx.next, /is qualified/);
});

test('review 1 L-2: requests count every attempt of the series, replaced ones included', () => {
  const larger = record({
    recipe: 'python-build/1',
    benchmark_id: 'p14-larger-ledgercheck-v6',
    attempts: [attempt(2), attempt(1), attempt(3), attempt(2)],
  });
  const web = record({
    state: 'stopped',
    passed: 0,
    reason: BROWSER_STOP,
    follows: larger.id,
    created_at: '2026-11-14T11:00:00.000Z',
    attempts: [attempt(0), attempt(0)],
  });
  assert.match(
    m.lastRunSummary([larger, web], 'm', prompts)!.requests,
    /used 8 plan requests/,
  );
});
