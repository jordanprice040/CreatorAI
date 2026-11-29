import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import {
  AUTOPILOT_SETTINGS_DEFAULT,
  autopilotNextSteps,
  autopilotSummary,
  handsOff,
  isHandsOff,
  routinePolicySummary,
  type AutopilotConfig,
  type SelectRequest,
  type SpecDraft,
} from '@creator/contracts';
import {
  DISCOVERY_SCENARIOS,
  canonicalHash,
  fixtureDispositions,
  fixtureHumilityReview,
  fixtureScorecards,
} from '@creator/domain';
import { ConnectionStore } from '@creator/db';
import { FixtureAdapter, PlanConnectionService } from '@creator/broker';
import { AutopilotRunner } from '@creator/api';
import { discoverySetup, owner } from './discovery-harness.js';
import { FAKE_MODEL as MODEL, connect, fakeHost } from './proposal-harness.js';
import { SUBSCRIBED, fakeCalls, setFake } from './claude-fake.js';

// ADR-0142 (Jordan, November 28): "Draft the spec, I freeze it". At a software option chosen for
// a build, the autopilot asks a model qualified for drafting specs for a whole-spec draft, saves
// it as an unfrozen spec marked as drafted, and stops only for a person to freeze it. Off, or
// with no qualified model, it stops for a person to write the spec, as before, and says why.

const software = DISCOVERY_SCENARIOS.find((s) => s.key === 'software')!;
const bench = (name: string) =>
  JSON.parse(
    readFileSync(
      new URL(
        `../../config/connections/benchmarks/${name}.json`,
        import.meta.url,
      ),
      'utf8',
    ),
  ) as Record<string, unknown>;
const cliCase = (stdin: string, stdout: string, exit_code = 0) => ({
  args: [],
  stdin,
  stdout,
  exit_code,
});
const SPEC_REPLY = JSON.stringify({
  title: 'No-show flag tool',
  notes: 'Assumed one appointment per line.',
  spec: {
    audience: 'Clinic front desk',
    problem_statement: 'Front desks need to see likely no-shows.',
    user_flows: [{ key: 'F1', name: 'Flag', steps: ['Paste the list'] }],
    scope: ['Flags lines with two or more past no-shows'],
    non_goals: ['Sending reminders'],
    acceptance_checks: [
      {
        key: 'A1',
        flow: 'F1',
        statement: 'Flags repeat no-shows',
        measure: 'Exact output',
        method: 'automated_test',
        cases: [
          cliCase('ann 2\n', 'ann FLAG\n'),
          cliCase('bob 0\n', 'bob\n'),
          cliCase('', ''),
        ],
      },
      {
        key: 'A2',
        statement: 'Rejects bad lines',
        measure: 'Exit code',
        method: 'automated_test',
        cases: [
          cliCase('x\n', 'line 1: invalid\n', 1),
          cliCase('a b c\n', 'line 1: invalid\n', 1),
        ],
      },
    ],
    risks: [],
    tasks: [
      {
        key: 'T1',
        title: 'Write the tool',
        role: 'builder',
        file_scope: ['src'],
        depends_on: [],
        acceptance: ['A1', 'A2'],
        deliverable: 'src/main.py',
      },
    ],
  },
});

const inHours = (h: number) =>
  new Date(Date.now() + h * 3600_000).toISOString();

test('ADR-0142: Draft the spec, I freeze it is part of Hands-off and off by default', () => {
  assert.equal(AUTOPILOT_SETTINGS_DEFAULT.draft_spec, false);
  assert.equal(handsOff(AUTOPILOT_SETTINGS_DEFAULT).draft_spec, true);
  // Hands-off saved before the switch joined it reads as not on yet.
  assert.equal(
    isHandsOff({ ...handsOff(AUTOPILOT_SETTINGS_DEFAULT), draft_spec: false }),
    false,
  );
});

test('ADR-0142: with the setting on, the autopilot drafts and saves an unfrozen spec and stops only for a person to freeze it', async (t) => {
  const s = await discoverySetup(t, new FixtureAdapter());
  if (!s) return;
  // A clinic discovery, scored, with the build option chosen for build by the owner.
  const { detail, runId, seeded } = await s.discover(software);
  const problem = detail.workflow.result!.discovery!.catalog_records.problem!;
  const evidence = seeded.evidence.map((e) => ({ id: e.claim_id, version: 1 }));
  const first = await s.store.selectionReport(owner, s.ws.id, problem.id);
  const alts = first.suitability.candidates.map((c) => c.alternative);
  for (const card of fixtureScorecards(alts, evidence))
    await s.store.recordScorecard(owner, s.ws.id, card);
  const build = alts.find((a) => a.kind === 'build')!;
  await s.store.createEntity(owner, s.ws.id, {
    kind: 'humility_review',
    title: 'Humility review: no-show flags',
    body: fixtureHumilityReview(
      { id: build.id, version: build.version },
      evidence,
    ),
  });
  const report = await s.store.selectionReport(owner, s.ws.id, problem.id);
  const req: SelectRequest = {
    problem: { id: report.problem.id, version: report.problem.version },
    report_hash: report.report_hash,
    // Only the build option advances, so the autopilot carries this one choice on.
    dispositions: fixtureDispositions(report).map((d) =>
      d.disposition === 'select_for_build'
        ? d
        : {
            ...d,
            disposition: 'defer' as const,
            reasons: ['Not now (test).'],
            reverse_if: 'New evidence.',
          },
    ),
    override_reason:
      'Reminders are recommended too; no coordinator is funded this quarter (test).',
    rationale: 'Test selection.',
    shortlist_size: 3,
    data_class: 'synthetic',
  };
  const asked = await s.store.select(owner, s.ws.id, runId, req);
  const decision = await s.store.getDecision(
    owner,
    s.ws.id,
    asked.admission.decision_id!,
  );
  await s.store.answerDecision(owner, s.ws.id, decision.id, {
    choice: 'approve_once',
    option_id: null,
    rationale: 'Approved for this exact version (test).',
    coverage_hash: decision.coverage.coverage_hash,
    standing_expires_at: null,
    time_spent_ms: null,
    interruption: null,
  });
  const selection = (await s.store.select(owner, s.ws.id, runId, req))
    .selection!;
  assert.ok(
    selection.dispositions.some(
      (d) =>
        d.alternative.id.toLowerCase() === build.id.toLowerCase() &&
        d.disposition === 'select_for_build',
    ),
  );

  // A Claude Code stand-in connection qualified for drafting specs (spec-cases-v2).
  const store = new ConnectionStore(s.db.pool);
  const host = fakeHost(SPEC_REPLY);
  const service = new PlanConnectionService({
    store,
    vault: null,
    claudeCode: host,
    claudeCodeFixtureEnv: { CREATOR_CLAUDE_STAND_IN: 'fake' },
  });
  const conn = await connect(store, s.ws.id, service);
  const qualify = async () => {
    const manifest = bench('spec-cases-v2');
    await s.db.pool.query(
      `insert into plan_qualifications (id,connection_id,model_id,task_class,manifest,manifest_hash,min_held_out_cases,floor,state,development,held_out,created_by,decided_at)
     values ($1,$2,$3,'specification',$4,$5,5,$6,'qualified',$7,$7,$8,clock_timestamp())`,
      [
        randomUUID(),
        conn.id,
        MODEL,
        JSON.stringify(manifest),
        canonicalHash(manifest),
        JSON.stringify({ numerator: 1, denominator: 1 }),
        JSON.stringify({ total: 5, passed: 5 }),
        owner.actorId,
      ],
    );
  };
  const calls = () =>
    fakeCalls(host.config_dir).filter((x) => x.args[0] === '-p').length;
  // Requests sent after the connection's own checks.
  const before = calls();
  const sent = () => calls() - before;

  // Tests wrap the press to stop or restart the autopilot while its draft is out.
  let around = (call: () => Promise<SpecDraft>) => call();
  const makeRunner = () =>
    new AutopilotRunner(store, null, {
      pollMs: 5,
      onWait: () => s.worker.settle(),
      specs: (ctx, ws, body) => around(() => service.specDraft(ctx, ws, body)),
    });
  let runner = makeRunner();
  let current = '';
  const envelope = (await s.store.listEnvelopes(owner, s.ws.id))[0]!;
  const pricing = (await s.store.listPricing(owner, s.ws.id))[0]!;
  const config: AutopilotConfig = {
    resource_setup: {
      kind: 'api',
      envelope_id: envelope.id,
      pricing_snapshot_id: pricing.id,
    },
    data_class: 'synthetic',
    research: null,
    explore: {
      interests: [],
      target_groups: [],
      exclusions: [],
      only_hosts: [],
      excluded_hosts: [],
      max_candidates: 3,
      max_claims: 30,
      max_age_days: 3650,
      leave_out: [],
    },
    evidence_roles: [
      'problem',
      'affected_users',
      'workaround',
      'existing_tool',
    ],
    perspectives: [
      'software',
      'existing_tool',
      'process_change',
      'human_led',
      'hybrid',
    ],
    excluded: [],
    max_revisions: 1,
    limits: { max_calls: 20, ends_at: inHours(2) },
    start: {
      stage: 'select',
      problem: { id: report.problem.id, version: report.problem.version },
    },
  };
  const startAt = async () => {
    const id = await s.run();
    const p = {
      stages: ['selection' as const],
      data_classes: ['synthetic' as const],
      max_actions: 50,
      max_total_nano_usd: '100000000000',
      stop_on: ['person_rejects' as const],
      expires_at: inHours(4),
      rationale: 'Test autopilot policy.',
    };
    await store.setRoutinePolicy(owner, s.ws.id, id, {
      ...p,
      summary_seen: routinePolicySummary(p),
    });
    const a = await runner.start(owner, s.ws.id, id, {
      config,
      summary_seen: autopilotSummary(config),
    });
    current = a.id;
    await runner.settled(a.id);
    return store.getAutopilot(owner, s.ws.id, a.id);
  };
  const specs = async () =>
    (
      await s.store.listEntities(owner, s.ws.id, {
        kind: 'specification',
        status: 'active',
      })
    ).length;

  // Off (the default): it stops at the spec for a person to write, sends nothing, saves nothing.
  const off = await startAt();
  const offStop = off.steps.at(-1)!;
  assert.equal(off.outcome, 'needs_person', off.explanation);
  assert.equal(offStop.stage, 'spec', JSON.stringify(off.steps));
  assert.equal(offStop.stop_kind, 'spec');
  assert.equal(offStop.child, null);
  assert.match(offStop.note, /Draft the spec, I freeze it” is off/);
  assert.equal(sent(), 0);
  assert.equal(await specs(), 0);
  assert.equal(autopilotNextSteps(off)[0]?.label, 'Write the spec');

  // On: one drafting request, one unfrozen spec marked as drafted, and a stop to freeze it.
  await store.saveAutopilotSettings(owner, s.ws.id, {
    expected_version: 0,
    values: { ...AUTOPILOT_SETTINGS_DEFAULT, draft_spec: true },
  });
  // On, with no model qualified for drafting specs: it stops for a person and says why.
  const unqualified = await startAt();
  assert.equal(unqualified.steps.at(-1)!.child, null);
  assert.match(
    unqualified.steps.at(-1)!.note,
    /no model is qualified for drafting specs/,
  );
  assert.equal(sent(), 0);
  assert.equal(await specs(), 0);
  await qualify();

  // Review 1 of #266, L-4 (b): a draft that fails stops for a person with the reason; no spec.
  setFake(host.config_dir, { status: SUBSCRIBED, text: 'Not a spec.' });
  const failed = await startAt();
  assert.equal(failed.steps.at(-1)!.child, null);
  assert.match(failed.steps.at(-1)!.note, /draft failed/);
  assert.equal(sent(), 1);
  assert.equal(await specs(), 0);
  setFake(host.config_dir, { status: SUBSCRIBED, text: SPEC_REPLY });

  // M-1 / L-4 (c): Stop while the draft is out ends the autopilot at once and saves nothing;
  // the draft still finishes and waits beside the form.
  // Re-review of #266: the draft is held until the autopilot has stopped, so the test fails
  // (times out) if Stop still waits for it.
  let out: Promise<SpecDraft> | null = null;
  let release = () => {};
  const held = (call: () => Promise<SpecDraft>) => {
    out = call();
    const gate = new Promise<void>((r) => (release = r));
    return gate.then(() => out!);
  };
  const within = <T>(p: Promise<T>, what: string) =>
    Promise.race([
      p,
      new Promise<never>((_, no) =>
        setTimeout(() => no(new Error(`${what} waited for the draft`)), 5000),
      ),
    ]);
  around = (call) => {
    const r = held(call);
    void runner.cancel(owner, s.ws.id, current, { reason: 'Test stop.' });
    return r;
  };
  const stopped = await within(startAt(), 'Stop');
  assert.equal(stopped.outcome, 'cancelled', stopped.explanation);
  release();
  const draft = await out!;
  assert.equal(draft.state, 'completed');
  assert.equal(sent(), 2);
  assert.equal(await specs(), 0);

  // L-4 (a): the studio closes while the draft is out; the next one repeats the same press
  // and command key, so the draft is not asked again and one spec is saved.
  const closing = runner;
  let closed: Promise<void> | null = null;
  around = (call) => {
    const r = held(call);
    // Closing does not wait for the held draft either.
    closed = within(closing.close(), 'Closing the studio');
    return r;
  };
  const cut = await startAt();
  await closed!;
  release();
  await out!;
  assert.equal(cut.state, 'running');
  assert.equal(sent(), 3);
  assert.equal(await specs(), 0);
  around = (call) => call();
  runner = makeRunner();
  await runner.recover();
  await runner.settled(cut.id);
  const on = await store.getAutopilot(owner, s.ws.id, cut.id);
  const onStop = on.steps.at(-1)!;
  assert.equal(on.outcome, 'needs_person', on.explanation);
  assert.equal(onStop.stop_kind, 'spec');
  assert.equal(onStop.calls, 1);
  assert.equal(onStop.child?.kind, 'specification');
  assert.match(onStop.note, /drafted the spec “No-show flag tool”/);
  assert.match(onStop.note, /only you freeze a spec/);
  assert.ok(onStop.no_retry, 'Continue cannot freeze it');
  assert.equal(sent(), 3);
  assert.equal(await specs(), 1);
  const status = await s.store.specStatus(owner, s.ws.id, onStop.child!.id);
  assert.equal(status.frozen_current, false);
  assert.equal(status.latest_freeze, null);
  const saved = (
    await s.store.listEntities(owner, s.ws.id, { kind: 'specification' })
  )[0]!;
  assert.equal(saved.id, onStop.child!.id);
  const body = saved.body as {
    selection_id: string;
    drafted?: { drafts: { kind: string; model_id: string }[]; edited: boolean };
  };
  assert.equal(body.selection_id, selection.id);
  assert.equal(body.drafted?.drafts[0]?.kind, 'spec');
  assert.equal(body.drafted?.drafts[0]?.model_id, MODEL);
  assert.equal(body.drafted?.edited, false);
  assert.deepEqual(
    autopilotNextSteps(on).map((n) => n.label),
    ['Read and freeze the spec'],
  );

  // A later autopilot at the same choice finds the saved spec and drafts nothing new.
  const again = await startAt();
  const againStop = again.steps.at(-1)!;
  assert.equal(againStop.child?.id, onStop.child!.id);
  assert.match(againStop.note, /already saved/);
  // N-1: nothing was pressed, so the call it set aside went back.
  assert.equal(againStop.calls, 0);
  assert.equal(sent(), 3);
  assert.equal(await specs(), 1);

  // L-1 / L-4 (d): an archived spec cannot be frozen, so the next autopilot drafts again.
  await s.store.archiveEntity(owner, s.ws.id, saved.id, {
    expected_version: saved.version,
    reason: 'Starting over (test).',
  });
  const fresh = await startAt();
  const freshStop = fresh.steps.at(-1)!;
  assert.equal(freshStop.child?.kind, 'specification');
  assert.notEqual(freshStop.child?.id, saved.id);
  assert.equal(sent(), 4);
  assert.equal(await specs(), 1);

  // N-4: the store refuses an autopilot's freeze, whatever calls it.
  await assert.rejects(
    s.store.freezeSpec(
      { ...owner, autopilot: { id: fresh.id } },
      s.ws.id,
      fresh.run_id,
      {
        spec: { id: freshStop.child!.id, version: 1 },
        justification: 'Test.',
        data_class: 'synthetic',
      },
    ),
    /An autopilot never freezes a spec/,
  );
});
