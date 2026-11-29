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
  ) => { state: string; text: string };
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
    /last try \(p15-small-signup-v5, .*\) ended not qualified: Attempt 2 failed\./,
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
