import {
  AI_RUN_TASK_IDS,
  RECIPE_BENCHMARKS,
  isQualified,
  recipePasses,
  unqualifiedTrial,
  type PlanQualification,
  type RecipeAttempt,
  type RecipeBenchmarkOffers,
  type RecipeQualificationRecord,
} from '@creator/contracts';

// ADR-0105 (B1): the rules behind "Qualify building" on Models and the build qualification note
// on Build. The server decides every start and every request; these only explain them first.

export type RecipeOffer = RecipeBenchmarkOffers['benchmarks'][number];
export type RolePrompts = RecipeBenchmarkOffers['role_prompts'];

/** The newest record of a model on a benchmark, in the order the server lists them. */
export function latestRecord(
  records: readonly RecipeQualificationRecord[],
  model: string,
  benchmark: string,
): RecipeQualificationRecord | null {
  return (
    records
      .filter((r) => r.model_id === model && r.benchmark_id === benchmark)
      .sort((a, b) => b.created_at.localeCompare(a.created_at))[0] ?? null
  );
}

/** Whether a record is for the prompts a build records today. */
export const onCurrentPrompts = (
  r: Pick<
    RecipeQualificationRecord,
    'builder_prompt_sha256' | 'reviewer_prompt_sha256'
  >,
  prompts: RolePrompts,
) =>
  r.builder_prompt_sha256 === prompts.builder_prompt_sha256 &&
  r.reviewer_prompt_sha256 === prompts.reviewer_prompt_sha256;

/**
 * Why a build qualification can't start now, in the server's words (startRecipeQualification):
 * the connection allows both roles and synthetic data, the model is verified and qualified for
 * both roles under their current prompts, the benchmark's freeze is intact, and nothing else is
 * running on the connection. Empty when it may start.
 */
export function startBlockers(input: {
  allowedTasks: readonly string[];
  allowedData: readonly string[];
  verified: readonly string[];
  qualifications: readonly PlanQualification[];
  records: readonly RecipeQualificationRecord[];
  model: string;
  offer: RecipeOffer;
}): string[] {
  const { model } = input;
  const out: string[] = [];
  if (!input.allowedTasks.includes('patch_build'))
    out.push("This connection doesn't allow the builder (patch_build).");
  if (!input.allowedTasks.includes('independent_review'))
    out.push(
      "This connection doesn't allow the reviewer (independent_review).",
    );
  if (!input.allowedData.includes('synthetic'))
    out.push(
      "This connection doesn't allow synthetic data, which the benchmarks use.",
    );
  if (!model || !input.verified.includes(model))
    out.push('Verify a model above first.');
  else {
    if (!isQualified(input.qualifications, model, 'patch_build'))
      out.push(
        `${model} isn't qualified as the builder yet: qualify it with t12-builder-v3 above.`,
      );
    if (!isQualified(input.qualifications, model, 'independent_review'))
      out.push(
        `${model} isn't qualified as the reviewer yet: qualify it with t12-reviewer-v3 above.`,
      );
  }
  if (input.offer.freeze_problems.length)
    out.push(
      `This benchmark can't run: ${input.offer.freeze_problems.join('; ')}.`,
    );
  if (input.records.some((r) => r.state === 'running'))
    out.push('A build qualification is already running on this connection.');
  return out;
}

/** What any build qualification commits to while it runs, after its own lines. */
function runNotes(fixture: boolean): string[] {
  return [
    fixture
      ? 'This is a fixture connection: the record is labelled fixture and says nothing about a real model.'
      : 'Plan requests are $0 on the plan and count against this connection’s daily cap. The data is synthetic.',
    'It runs in the background on this computer, and you can leave the page. Stop ends it after the request in progress answers or reaches its time limit (at most 2 minutes); nothing more is sent.',
    'Keep other work off this connection until it ends (chat, the autopilot, model checks): the connection takes one request at a time, so a role request waits for another one, up to 4 minutes, and a longer wait ends the attempt without a verdict.',
  ];
}

/** What Start commits to, in plain words, before the person confirms it. */
export function startPacket(
  offer: RecipeOffer,
  model: string,
  fixture: boolean,
): string[] {
  const c = offer.caps;
  const lines = [
    `${offer.attempts} builds of the frozen benchmark "${offer.label}" with ${model} as builder and reviewer. Every attempt must pass for the model to qualify; the first failed attempt ends it early.`,
    `Each build usually takes ${offer.typical_requests} plan requests and may take up to ${c.max_calls} (${c.max_repairs} repair round${c.max_repairs === 1 ? '' : 's'}). An attempt stopped by a sign-in, limit or outage is replaced once, so the most it can use is ${offer.max_requests} requests.`,
    `Pass bars: the build verifies (every frozen check passes and the reviewer approves) within ${c.max_calls} requests, and the exported package passes them again${offer.extended_cases ? `, plus ${offer.extended_cases} extended cases` : ''}${offer.scale === 'larger' ? ' and a structure check' : ''}.`,
  ];
  return [
    ...lines.slice(0, 2),
    runNotes(fixture)[0]!,
    lines[2]!,
    ...runNotes(fixture).slice(1),
  ];
}

// ---- Build sizes (ADR-0141): what each qualification unlocks ---------------------------------

export type BuildSizeKey = 'small_python' | 'larger_python' | 'web';
export interface BuildSize {
  key: BuildSizeKey;
  label: string;
  /** Which builds this size covers, in the words the build labels use. */
  detail: string;
  recipe: 'python-build/1' | 'static-web/1';
  /** The benchmark its Qualify button runs; null when the size needs no build qualification. */
  benchmark: string | null;
}

/**
 * The build sizes in the order the page lists them. A larger Python pass covers extra large
 * builds too: the label knows only small and larger (ADR-0112), and p14-xl-v1 lifts no label.
 */
export const BUILD_SIZES: readonly BuildSize[] = [
  {
    key: 'small_python',
    label: 'Small Python programs',
    detail: 'one Python file and at most 10 checks',
    recipe: 'python-build/1',
    benchmark: null,
  },
  {
    key: 'larger_python',
    label: 'Larger Python programs',
    detail:
      'more than one Python file or more than 10 checks, extra large ones included',
    recipe: 'python-build/1',
    benchmark: 'p14-larger-ledgercheck-v6',
  },
  {
    key: 'web',
    label: 'Web pages',
    detail: 'static pages checked in a browser',
    recipe: 'static-web/1',
    benchmark: 'p15-small-signup-v5',
  },
];

export type SizeState =
  | 'ready'
  | 'needs_roles'
  | 'qualified'
  | 'fixture'
  | 'running'
  | 'queued'
  | 'older_prompts'
  | 'not_yet';
export interface SizeStatus {
  state: SizeState;
  text: string;
  /** The studio's own words for why the last try ended, for a details toggle. */
  raw?: string;
}

const day = (iso: string) => iso.slice(0, 16).replace('T', ' ');

/**
 * Where one build size stands for this model on this connection, by the same rule the build
 * labels use (unqualifiedTrial): a non-fixture pass on one of the size's current benchmark
 * versions with today's role prompts.
 */
export function sizeStatus(
  size: BuildSize,
  input: {
    records: readonly RecipeQualificationRecord[];
    prompts: RolePrompts | null;
    model: string;
    qualifications: readonly PlanQualification[];
  },
): SizeStatus {
  const { records, prompts, model } = input;
  const roles =
    !!model &&
    isQualified(input.qualifications, model, 'patch_build') &&
    isQualified(input.qualifications, model, 'independent_review');
  if (!size.benchmark)
    return roles
      ? {
          state: 'ready',
          text: 'Ready: no build qualification needed once the builder and reviewer are qualified, as they are.',
        }
      : {
          state: 'needs_roles',
          text: 'Needs the builder and reviewer qualified first (Qualify a model, above).',
        };
  const listed = RECIPE_BENCHMARKS[size.recipe] ?? [];
  const mine = records.filter(
    (r) =>
      r.model_id === model &&
      r.recipe === size.recipe &&
      listed.includes(r.benchmark_id),
  );
  const running = mine.find((r) => r.state === 'running');
  if (running)
    return {
      state: 'running',
      text: `Qualifying now: ${running.passed} of ${running.attempts_needed} builds passed so far.`,
    };
  const waiting = records.find(
    (r) =>
      r.state === 'running' &&
      r.model_id === model &&
      r.queued.some((b) => listed.includes(b)),
  );
  if (waiting)
    return {
      state: 'queued',
      text: `Queued: starts by itself after ${waiting.benchmark_id}, if that one qualifies.`,
    };
  const passes = mine.filter((r) => r.state === 'qualified');
  const current = passes.filter((r) => prompts && onCurrentPrompts(r, prompts));
  const real = current.find((r) => !r.fixture);
  if (real)
    return {
      state: 'qualified',
      text: `Qualified: ${model} passed ${real.benchmark_id} here with today's role prompts.`,
    };
  if (current.length)
    return {
      state: 'fixture',
      text: 'Passed on this fixture connection, which says nothing about a real model, so its builds stay unqualified trials.',
    };
  if (passes.length)
    return {
      state: 'older_prompts',
      text: `Passed with older role prompts, so it no longer counts. Qualify again to lift the label with today's prompts.`,
    };
  const last = mine
    .slice()
    .sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
  return {
    state: 'not_yet',
    text: last
      ? `Not qualified yet: the last try (${last.benchmark_id}, ${day(last.finished_at ?? last.created_at)} UTC) ${outcomeWords(last)}.`
      : `Not qualified yet: its builds are labelled unqualified trials.`,
    ...(last?.reason ? { raw: last.reason } : {}),
  };
}

// ---- What happened, in plain words ------------------------------------------------------------

/** Why a qualification ended without qualifying, in plain words, and the one thing to do next. */
export interface PlainStop {
  /** Completes "because ...". */
  cause: string;
  /** Whether the result judged the model's own work (a failed build) or only the setup. */
  aboutModel: boolean;
  next: string;
}

const AGAIN = 'then press Qualify.';
/**
 * The studio's stop reasons, most specific first. They are matched anywhere in the reason,
 * because a twice-stopped attempt wraps its replacement's reason.
 */
const STOP_CAUSES: readonly [RegExp, string, string][] = [
  [
    /reviewed headless browser/,
    'the browser the studio checks web pages with is not set up in WSL on this computer',
    `Set up the web browser in WSL (run install_browser.py; see docs/STATIC_WEB_RECIPE.md), ${AGAIN}`,
  ],
  [
    /Missing isolation capability/,
    'a tool the studio’s worker needs is not installed in WSL',
    `Install what the details name in WSL (see docs/LOCAL_DEVELOPMENT.md), ${AGAIN}`,
  ],
  [
    /The worker did not finish check|could not finish the package re-check/,
    'the studio’s worker could not run the checks',
    `Make sure the worker runs in WSL (see docs/LOCAL_DEVELOPMENT.md), ${AGAIN}`,
  ],
  [
    /^Stopped by the owner/,
    'you pressed Stop',
    'Press Qualify when you want to run it again.',
  ],
  [
    /daily request cap/,
    'today’s daily request cap ran out',
    'Press Qualify again when the cap has room.',
  ],
  [
    /unknown outcome|past its time limit/,
    'an earlier plan request on this connection has an unknown outcome',
    `Settle that request under Models and connections, ${AGAIN}`,
  ],
  [
    /per-request input cap/,
    'the connection’s per-request input cap is smaller than this benchmark needs, or changed during the run',
    `Set the input cap under Models and connections, ${AGAIN}`,
  ],
  [
    /The studio stopped during this attempt/,
    'the studio closed while it was building (nothing was re-sent)',
    'Press Qualify again.',
  ],
  [
    /Plan roles are not ready|isn't qualified as the|Check model access/,
    'the builder or reviewer was not ready on this connection',
    `Check the model and its builder and reviewer qualifications above, ${AGAIN}`,
  ],
  [
    /Role stopped|Plan request refused|can't take requests now/,
    'a plan request got no answer (a sign-in, usage limit or outage)',
    `Check the connection under Models and connections, ${AGAIN}`,
  ],
];

/** Why a finished qualification did not qualify, from its state and the studio's reason. */
export function plainStop(
  state: RecipeQualificationRecord['state'],
  reason: string | null,
): PlainStop {
  if (state === 'not_qualified')
    return {
      cause:
        'a build did not meet the pass bars, which counts against the model',
      aboutModel: true,
      next: 'Nothing to fix: this is a result about the model. Its builds of this size stay unqualified trials; qualifying again spends plan requests and may end the same way.',
    };
  const hit = STOP_CAUSES.find(([re]) => re.test(reason ?? ''));
  return hit
    ? { cause: hit[1], aboutModel: false, next: hit[2] }
    : {
        cause: 'something outside the model stopped it',
        aboutModel: false,
        next: `Read the details, fix what they name, ${AGAIN}`,
      };
}

/** "stopped before a verdict, because ...": how one finished record ended. */
function outcomeWords(r: RecipeQualificationRecord): string {
  if (r.state === 'qualified') return 'qualified';
  if (r.state === 'running') return 'is running';
  const p = plainStop(r.state, r.reason);
  return r.state === 'not_qualified'
    ? `did not qualify, because ${p.cause}`
    : `stopped before a verdict, because ${p.cause}; this says nothing about the model`;
}

/** A benchmark's name on this page: its build size when it has one. */
const sizeLabel = (benchmark: string) => {
  const recipe = liftingRecipe(benchmark);
  return (
    BUILD_SIZES.find((s) => s.benchmark && s.recipe === recipe)?.label ??
    benchmark
  );
};

/** The recipe whose build label a benchmark can lift (ADR-0112), or null for any other. */
const liftingRecipe = (benchmark: string) =>
  (Object.entries(RECIPE_BENCHMARKS).find(([, ids]) =>
    ids?.includes(benchmark),
  )?.[0] ?? null) as BuildSize['recipe'] | null;

export interface RunSummary {
  title: string;
  /** One line per benchmark the run covered, in order. */
  lines: { label: string; ok: boolean; text: string }[];
  requests: string;
  next: string;
  /** The studio's own words for each stop, for a details toggle. */
  raw: string[];
}

/**
 * ADR-0141: what happened to this model's last finished qualification run here, whole series
 * included: which sizes passed, which stopped and why, the plan requests it used, and the one
 * next step. Null while one runs (the running row says where it stands) or before any.
 */
export function lastRunSummary(
  records: readonly RecipeQualificationRecord[],
  model: string,
  prompts: RolePrompts | null,
): RunSummary | null {
  // Review 1 M-1: only build-size runs, the ones the size rows below are judged by; a stress
  // test or a thesis task lifts no label and has its own record under "Past build qualifications".
  const mine = records.filter(
    (r) =>
      r.model_id === model &&
      r.source === 'in_app' &&
      liftingRecipe(r.benchmark_id) === r.recipe,
  );
  if (mine.some((r) => r.state === 'running')) return null;
  const latest = mine
    .slice()
    .sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
  if (!latest) return null;
  const byId = (id: string | null) => mine.find((r) => r.id === id);
  let root = latest;
  const seen = new Set([root.id]);
  for (
    let up = byId(root.follows);
    up && !seen.has(up.id);
    up = byId(up.follows)
  ) {
    seen.add(up.id);
    root = up;
  }
  const chain = [root];
  for (
    let down = mine.find((r) => r.follows === root.id);
    down && !chain.includes(down);
    down = mine.find((r) => r.follows === chain.at(-1)!.id)
  )
    chain.push(down);
  const end = chain.at(-1)!;
  const lines: RunSummary['lines'] = [];
  const raw: string[] = [];
  // Review 1 L-1: a pass counts the way the size rows count it (sizeStatus).
  let older = false;
  let fixturePass = false;
  for (const r of chain) {
    const label = sizeLabel(r.benchmark_id);
    const builds = `${r.passed} of ${r.attempts_needed} builds passed`;
    if (r.state === 'qualified') {
      if (prompts && !onCurrentPrompts(r, prompts)) {
        older = true;
        lines.push({
          label,
          ok: false,
          text: `passed with older role prompts, so it no longer counts (${builds}).`,
        });
      } else if (r.fixture) {
        fixturePass = true;
        lines.push({
          label,
          ok: true,
          text: `passed on this fixture connection, which says nothing about a real model, so its builds stay unqualified trials (${builds}).`,
        });
      } else lines.push({ label, ok: true, text: `qualified (${builds}).` });
    } else {
      const p = plainStop(r.state, r.reason);
      lines.push({
        label,
        ok: false,
        text:
          r.state === 'not_qualified'
            ? `did not qualify, because ${p.cause} (${builds}).`
            : `stopped before a verdict, because ${p.cause}. This says nothing about the model${r.passed ? ` (${builds} before it stopped)` : ''}.`,
      });
      if (r.reason) raw.push(`${r.benchmark_id}: ${r.reason}`);
    }
  }
  let next =
    end.state !== 'qualified'
      ? plainStop(end.state, end.reason).next
      : older
        ? 'Press Qualify again to lift the label with today’s role prompts.'
        : fixturePass
          ? 'Nothing more to do here: a pass on a fixture connection never lifts the label. Qualify on a real connection for that.'
          : `Nothing to do: ${chain.length > 1 ? 'every size it ran' : 'this size'} is qualified.`;
  const [notStarted, ...rest] = end.queued;
  if (notStarted) {
    if (end.state === 'qualified') {
      const p = plainStop('stopped', end.queue_note);
      lines.push({
        label: sizeLabel(notStarted),
        ok: false,
        text: `did not start, because ${p.cause}.`,
      });
      if (end.queue_note) raw.push(end.queue_note);
      next = p.next;
    } else
      lines.push({
        label: sizeLabel(notStarted),
        ok: false,
        text: 'did not run, because the series ended before it.',
      });
    for (const q of rest)
      lines.push({
        label: sizeLabel(q),
        ok: false,
        text: 'did not run, because the series ended before it.',
      });
  }
  const used = chain.reduce(
    (n, r) => n + r.attempts.reduce((m, a) => m + a.requests, 0),
    0,
  );
  const plural = used === 1 ? '' : 's';
  return {
    title: `${chain.length > 1 || end.queued.length ? 'Last “Qualify for all build sizes” run' : 'Last qualification run'}, started ${day(root.created_at)} UTC`,
    lines,
    requests:
      used === 0
        ? 'No plan requests were used.'
        : root.fixture
          ? `It used ${used} plan request${plural} on this fixture connection.`
          : `It used ${used} plan request${plural} ($0 on the plan; they count against this connection’s daily cap).`,
    next,
    raw,
  };
}

/** Whether a size still needs a qualification run ("Qualify for all build sizes" runs these). */
export const sizeNeedsRun = (s: SizeStatus) =>
  s.state === 'not_yet' || s.state === 'older_prompts';

/** The order a series runs the sizes in: the larger Python benchmark first, then web. */
const SERIES_ORDER: readonly BuildSizeKey[] = ['larger_python', 'web'];

/** The benchmarks "Qualify for all build sizes" would run, in order. */
export function seriesOffers(
  statuses: ReadonlyMap<BuildSizeKey, SizeStatus>,
  offers: readonly RecipeOffer[],
): { size: BuildSize; offer: RecipeOffer }[] {
  const out: { size: BuildSize; offer: RecipeOffer }[] = [];
  for (const key of SERIES_ORDER) {
    const size = BUILD_SIZES.find((s) => s.key === key)!;
    const status = statuses.get(key);
    const offer = offers.find((o) => o.id === size.benchmark);
    if (status && sizeNeedsRun(status) && offer) out.push({ size, offer });
  }
  return out;
}

/** What "Qualify for all build sizes" commits to, before the person confirms it. */
export function seriesPacket(
  plan: readonly { size: BuildSize; offer: RecipeOffer }[],
  model: string,
  fixture: boolean,
  requestsLeft: number | null,
): string[] {
  const most = plan.reduce((n, p) => n + p.offer.max_requests, 0);
  const usual = plan.reduce(
    (n, p) => n + p.offer.attempts * p.offer.typical_requests,
    0,
  );
  const lines = [
    `${plan.length === 1 ? 'One qualification' : `${plan.length} qualifications, one after another`}, with ${model} as builder and reviewer: ${plan.map((p) => `${p.size.label} (${p.offer.attempts} builds of ${p.offer.id})`).join(', then ')}. Every build must pass.`,
    ...(plan.length > 1
      ? [
          'The next one starts by itself only when the one before it qualifies. The first that does not qualify ends the series, and this page says which size it was.',
        ]
      : []),
    `Usually about ${usual} plan requests in all; at most ${most} (${plan.map((p) => p.offer.max_requests).join(' + ')}), if every build used its whole limit and was replaced once.`,
  ];
  if (requestsLeft != null)
    lines.push(
      most <= requestsLeft
        ? `Today's daily cap has room for ${requestsLeft} more requests, so even the most it can use fits.`
        : `Today's daily cap has room for ${Math.max(0, requestsLeft)} more requests, fewer than the most it can use. If the cap runs out, the qualification in progress stops without a verdict on the model and the rest do not start; start again when the cap has room.`,
    );
  return [...lines, ...runNotes(fixture)];
}

/** What a benchmark outside the size rows is for, under "More benchmarks". */
export function benchmarkUse(offer: RecipeOffer): string {
  if ((AI_RUN_TASK_IDS as readonly string[]).includes(offer.id))
    return 'A held-out task of the thesis AI-only run. The run protocol runs it once; a pass lifts no build label.';
  const lifts = Object.entries(RECIPE_BENCHMARKS).find(([, ids]) =>
    ids?.includes(offer.id),
  );
  if (lifts)
    return lifts[0] === 'static-web/1'
      ? 'Also counts for web pages.'
      : 'An older version that also counts for larger Python programs.';
  return 'A stress test: its result is recorded here but lifts no build label.';
}

const STATE_WORDS: Record<RecipeQualificationRecord['state'], string> = {
  running: 'running',
  qualified: 'qualified',
  not_qualified: 'not qualified',
  stopped: 'stopped',
};
const ATTEMPT_WORDS: Record<RecipeAttempt['state'], string> = {
  running: 'running',
  passed: 'passed',
  failed: 'failed',
  invalid: 'no verdict',
};

/** One record's line: what ran, where it stands and when. */
export function recordLine(
  r: RecipeQualificationRecord,
  prompts: RolePrompts | null,
): string {
  const when = (r.finished_at ?? r.created_at).slice(0, 16).replace('T', ' ');
  const parts = [
    `${r.benchmark_id} on ${r.model_id}: ${STATE_WORDS[r.state]}`,
    r.state === 'running'
      ? `${r.passed} of ${r.attempts_needed} passed so far`
      : `${r.passed} of ${r.attempts_needed} attempts passed`,
    r.source === 'imported'
      ? `recorded before the app could run it (${when} UTC)`
      : `${when} UTC`,
  ];
  if (r.max_input_chars != null)
    parts.push(`input cap ${r.max_input_chars} characters`);
  if (r.fixture) parts.push('fixture, not evidence about a real model');
  // Review N-3 (ADR-0112): only a benchmark that can lift a label says it no longer does.
  if (
    prompts &&
    r.state === 'qualified' &&
    !onCurrentPrompts(r, prompts) &&
    (RECIPE_BENCHMARKS[r.recipe] ?? []).includes(r.benchmark_id)
  )
    parts.push('on older role prompts, so it no longer lifts the trial label');
  return parts.join(' · ');
}

/** One attempt's line. */
export function attemptLine(a: RecipeAttempt): string {
  const bits = [
    `Attempt ${a.slot}${a.replaces ? ' (replacement)' : ''}: ${ATTEMPT_WORDS[a.state]}`,
    `${a.requests} of ${a.request_limit} requests`,
  ];
  if (a.repairs != null)
    bits.push(`${a.repairs} repair round${a.repairs === 1 ? '' : 's'}`);
  if (a.result?.extended)
    bits.push(
      `extended ${a.result.extended.passed} of ${a.result.extended.total}`,
    );
  if (a.state !== 'running' && a.state !== 'passed' && a.reason)
    bits.push(a.reason);
  return bits.join(' · ');
}

/**
 * The Build page's note for a static web build on these roles: whether its package will be a
 * qualified build or an unqualified trial, and what would change it.
 */
export function webBuildNote(
  records: readonly RecipeQualificationRecord[],
  roles: { connection_id: string; model_id: string },
  prompts: RolePrompts | null,
): { qualified: boolean; text: string } {
  if (prompts) {
    const passes = recipePasses(records);
    if (!unqualifiedTrial('static-web/1', { ...roles, ...prompts }, passes)) {
      const r = records.find(
        (x) =>
          x.state === 'qualified' &&
          !x.fixture &&
          x.recipe === 'static-web/1' &&
          x.model_id === roles.model_id &&
          onCurrentPrompts(x, prompts),
      );
      return {
        qualified: true,
        text: `Web builds here are qualified: ${roles.model_id} passed ${r?.benchmark_id ?? 'the web benchmark'} on this connection with today's role prompts.`,
      };
    }
  }
  const running = records.find(
    (x) =>
      x.state === 'running' &&
      x.recipe === 'static-web/1' &&
      x.model_id === roles.model_id,
  );
  return {
    qualified: false,
    text: running
      ? `A web build qualification of ${roles.model_id} is running on this connection (${running.passed} of ${running.attempts_needed} passed so far); until it qualifies, web packages are unqualified trials.`
      : `Web packages built with ${roles.model_id} here are unqualified trials. Qualify building under Models and connections to lift the label.`,
  };
}

/** ADR-0112: whether larger Python packages built with these roles are qualified. */
export function largerPythonQualified(
  records: readonly RecipeQualificationRecord[],
  roles: { connection_id: string; model_id: string },
  prompts: RolePrompts | null,
): boolean {
  return (
    !!prompts &&
    !unqualifiedTrial(
      'python-build/1',
      { ...roles, ...prompts },
      recipePasses(records),
      'larger',
    )
  );
}

/**
 * ADR-0112 (review L-2): the Build page's note for a Python build whose package may be an
 * unqualified trial; null when it cannot be. `cases` is the task's frozen case count: more than 10
 * makes the package larger whatever files it has, otherwise only more than one Python file does.
 */
export function pythonBuildNote(
  route:
    | { kind: 'roles'; model_id: string; qualified: boolean }
    | { kind: 'codex' | 'broker' },
  cases: number,
): string | null {
  if (route.kind === 'roles' && route.qualified) return null;
  const when =
    cases > 10
      ? `This task froze ${cases} cases, so its package will be an unqualified trial`
      : 'If the package has more than one Python file, it will be labelled an unqualified trial';
  return route.kind === 'roles'
    ? `${when}: ${route.model_id} is not yet qualified for larger Python programs on this connection (a pass of the larger Python benchmark with today's role prompts). Qualify building under Models and connections lifts the label.`
    : `${when}: this route (${route.kind === 'codex' ? 'the Codex builder' : 'the pay-per-use broker'}) has no build qualification, so the label cannot be lifted here.`;
}
