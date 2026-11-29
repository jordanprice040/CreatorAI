import { useEffect, useRef, useState } from 'react';
import {
  AI_RUN_TASK_IDS,
  RecipeBenchmarkOffersSchema,
  RecipeQualificationListSchema,
  type PlanConnection,
  type PlanQualification,
  type RecipeBenchmarkOffers,
  type RecipeQualificationRecord,
} from '@creator/contracts';
import type { RecipeOffer } from './build-qualification.js';
import {
  BUILD_SIZES,
  attemptLine,
  benchmarkUse,
  lastRunSummary,
  latestRecord,
  recordLine,
  seriesOffers,
  seriesPacket,
  sizeStatus,
  startBlockers,
  startPacket,
  type BuildSizeKey,
  type SizeStatus,
} from './build-qualification.js';
import { api, message } from './oversight.js';
import { clearQualifyTarget, useQualifyTarget } from './qualify-target.js';

/** How often a running build qualification is read again while this section is open. */
const POLL_MS = 10_000;

/**
 * ADR-0105 (B1), ADR-0141: qualify building on this connection, one row per build size with
 * what it unlocks and where it stands, and one press to qualify every size that still needs it.
 * A qualification is three live builds of one frozen in-app benchmark with the model as builder
 * and reviewer, run by the studio in the background. Only a qualified, non-fixture record lifts
 * the "unqualified trial" label (web builds, and larger Python builds per ADR-0112), and only for
 * builds on this connection, this model and today's role prompts.
 */
export function QualifyBuilding({
  base,
  connection,
  models,
  qualifications,
  busy,
  preferred = null,
  requestsLeft = null,
  act,
}: {
  base: string;
  connection: Pick<PlanConnection, 'id' | 'fixture' | 'settings'>;
  /** Models verified on the Responses path of this connection. */
  models: string[];
  qualifications: PlanQualification[];
  busy: boolean;
  preferred?: string | null;
  /** Requests left under today's daily cap (with extra requests), when known. */
  requestsLeft?: number | null;
  act: (
    path: string,
    body: unknown,
    timeoutMs?: number,
    local?: (error: string) => void,
  ) => Promise<unknown>;
}) {
  const [offers, setOffers] = useState<RecipeBenchmarkOffers | null>(null);
  const [records, setRecords] = useState<RecipeQualificationRecord[]>([]);
  const [model, setModel] = useState('');
  const [bench, setBench] = useState('');
  const [confirm, setConfirm] = useState<null | 'one' | 'series'>(null);
  const [error, setError] = useState('');
  const [loadError, setLoadError] = useState('');
  const [reads, setReads] = useState(0);
  const [open, setOpen] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  const box = useRef<HTMLFieldSetElement>(null);
  const path = `plan-connections/${connection.id}/recipe-qualifications`;
  useEffect(() => {
    let live = true;
    Promise.all([
      api(RecipeBenchmarkOffersSchema, `${base}/recipe-benchmarks`),
      api(RecipeQualificationListSchema, `${base}/${path}`),
    ]).then(
      ([o, r]) => {
        if (!live) return;
        setOffers(o);
        setRecords(r);
        setLoadError('');
      },
      (e: unknown) =>
        live &&
        setLoadError(`Could not load build qualifications: ${message(e)}`),
    );
    return () => {
      live = false;
    };
  }, [base, path, reads]);
  const running = records.find((r) => r.state === 'running') ?? null;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setReads((n) => n + 1), POLL_MS);
    return () => clearTimeout(t);
  }, [running, reads]);
  // ADR-0141: opened from a build's "Qualify for larger builds": pick its model and benchmark
  // and show the confirmation; Start is still the person's own press.
  const target = useQualifyTarget();
  useEffect(() => {
    if (!target || target.connection_id !== connection.id || !offers) return;
    box.current?.scrollIntoView({ block: 'start' });
    clearQualifyTarget(target);
    // Review 1 L-3: never offer to qualify a different model than the build uses.
    if (!models.includes(target.model_id)) {
      setConfirm(null);
      setError(
        `${target.model_id} isn't verified on this connection now, so it can't be qualified for building here. Check model access for it above first.`,
      );
      return;
    }
    setModel(target.model_id);
    setBench(target.benchmark_id);
    setConfirm('one');
    setError('');
  }, [target, offers, connection.id, models.join('\n')]);
  const pick =
    (models.includes(model) ? model : '') ||
    (preferred && models.includes(preferred) ? preferred : '') ||
    models[0] ||
    '';
  const prompts = offers?.role_prompts ?? null;
  const statuses = new Map<BuildSizeKey, SizeStatus>(
    BUILD_SIZES.map((size) => [
      size.key,
      sizeStatus(size, { records, prompts, model: pick, qualifications }),
    ]),
  );
  const plan = offers ? seriesOffers(statuses, offers.benchmarks) : [];
  const summary = lastRunSummary(records, pick, connection.fixture);
  const rowBenchmarks = new Set(BUILD_SIZES.map((s) => s.benchmark));
  const more = (offers?.benchmarks ?? []).filter(
    (b) => !rowBenchmarks.has(b.id),
  );
  const offer = offers?.benchmarks.find((b) => b.id === bench) ?? null;
  const blockersFor = (o: RecipeOffer) =>
    startBlockers({
      allowedTasks: connection.settings.allowed_task_classes,
      allowedData: connection.settings.allowed_data_classes,
      verified: models,
      qualifications,
      records,
      model: pick,
      offer: o,
    });
  const blockers = offer ? blockersFor(offer) : [];
  const inputCap = connection.settings.caps.responses.max_input_chars;
  const seriesBlockers = plan.length
    ? [
        ...blockersFor(plan[0]!.offer),
        ...plan
          .slice(1)
          .filter((p) => p.offer.freeze_problems.length)
          .map(
            (p) =>
              `${p.offer.label} can't run: ${p.offer.freeze_problems.join('; ')}.`,
          ),
        // Review 1 L-1: the server checks each size's full floor at Start; this is its first part.
        ...plan
          .filter((p) => p.offer.min_input_chars > inputCap)
          .map(
            (p) =>
              `${p.offer.label} needs a per-request input cap of at least ${p.offer.min_input_chars} characters; this connection's is ${inputCap}. Raise it under Models and connections.`,
          ),
      ]
    : [];
  const seriesMost = plan.reduce((n, p) => n + p.offer.max_requests, 0);
  const latest = offer ? latestRecord(records, pick, offer.id) : null;
  const label = (id: string) =>
    offers?.benchmarks.find((b) => b.id === id)?.label ?? id;
  async function start(kind: 'one' | 'series') {
    const body =
      kind === 'series'
        ? {
            benchmark_id: plan[0]!.offer.id,
            model_id: pick,
            then: plan.slice(1).map((p) => p.offer.id),
          }
        : offer && { benchmark_id: offer.id, model_id: pick };
    if (!body) return;
    setError('');
    const out = await act(path, body, 30_000, setError);
    setConfirm(null);
    if (out) setReads((n) => n + 1);
  }
  async function stop(r: RecipeQualificationRecord) {
    setError('');
    await act(`recipe-qualifications/${r.id}/stop`, {}, undefined, setError);
    // Review 1 M-1: read again either way, so a refused Stop shows what runs now.
    setReads((n) => n + 1);
  }
  const ask = (id: string) => {
    setBench(id);
    setError('');
    setConfirm('one');
  };
  /** The confirmation for one benchmark, shown where it was asked for. */
  const confirmOne = offer && confirm === 'one' && (
    <>
      {latest && latest.state !== 'running' && (
        <p className="small">Last result: {recordLine(latest, prompts)}.</p>
      )}
      {blockers.length > 0 ? (
        <ul className="small">
          {blockers.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : (
        <div
          className="notice"
          role="group"
          aria-label="Confirm build qualification"
        >
          <ul className="small">
            {startPacket(offer, pick, connection.fixture).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <button
            type="button"
            disabled={busy}
            onClick={() => void start('one')}
          >
            Start {offer.attempts} build{offer.attempts === 1 ? '' : 's'}
          </button>{' '}
          <button
            type="button"
            className="text"
            onClick={() => setConfirm(null)}
          >
            Not now
          </button>
        </div>
      )}
    </>
  );
  const fromRow = offer && rowBenchmarks.has(offer.id);
  return (
    <fieldset ref={box}>
      <legend>Qualify building</legend>
      <p>
        Each build size is qualified on its own, for one model on this
        connection. Qualifying builds a frozen benchmark three times with the
        model as builder and reviewer, and the studio checks every result. Until
        a size is qualified, its packages still build but are labelled
        unqualified trials.
      </p>
      {loadError && <p className="small">{loadError}</p>}
      {models.length === 0 ? (
        <p className="small">Verify a model above first.</p>
      ) : (
        offers && (
          <>
            {models.length > 1 && (
              <div className="inline-form">
                <label htmlFor={`b-model-${connection.id}`} className="inline">
                  Model
                </label>
                <select
                  id={`b-model-${connection.id}`}
                  value={pick}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setConfirm(null);
                  }}
                >
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {summary && (
              <div
                className="notice run-summary"
                role="group"
                aria-label="What happened to the last qualification run"
              >
                <strong>{summary.title}</strong>
                <ul className="small">
                  {summary.lines.map((l) => (
                    <li key={l.label} className={l.ok ? 'run-ok' : 'run-not'}>
                      <strong>{l.label}</strong>: {l.text}
                    </li>
                  ))}
                </ul>
                <p className="small">{summary.requests}</p>
                <p className="small">
                  <strong>Next step:</strong> {summary.next}
                </p>
                {summary.raw.length > 0 && (
                  <details className="small">
                    <summary>Details from the studio</summary>
                    <ul>
                      {summary.raw.map((r) => (
                        <li key={r} className="raw-reason">
                          {r}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            )}
            <ul className="build-sizes" aria-label={`Build sizes for ${pick}`}>
              {BUILD_SIZES.map((size) => {
                const st = statuses.get(size.key)!;
                const o = offers.benchmarks.find(
                  (b) => b.id === size.benchmark,
                );
                const done =
                  st.state === 'qualified' ||
                  st.state === 'ready' ||
                  st.state === 'fixture';
                return (
                  <li key={size.key} className={`build-size size-${st.state}`}>
                    <strong>{size.label}</strong>{' '}
                    <span className="small">({size.detail})</span>
                    <br />
                    <span className="small">{st.text}</span>
                    {st.raw && (
                      <details className="small">
                        <summary>Details from the studio</summary>
                        <p className="raw-reason">{st.raw}</p>
                      </details>
                    )}
                    {o && !running && !done && (
                      <>
                        {' '}
                        <button
                          type="button"
                          className="secondary"
                          disabled={busy || !pick}
                          onClick={() => ask(o.id)}
                        >
                          {st.state === 'older_prompts'
                            ? 'Qualify again'
                            : 'Qualify'}{' '}
                          (up to {o.max_requests} plan requests)
                        </button>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
            {!running &&
              (plan.length > 0 ? (
                <p>
                  <button
                    type="button"
                    disabled={busy || !pick}
                    onClick={() => {
                      setError('');
                      setConfirm('series');
                    }}
                  >
                    Qualify for all build sizes (up to {seriesMost} plan
                    requests)
                  </button>
                </p>
              ) : (
                [...statuses.values()].every((st) =>
                  ['qualified', 'ready', 'fixture'].includes(st.state),
                ) && (
                  <p className="small">
                    {[...statuses.values()].some((st) => st.state === 'fixture')
                      ? `Every build size has passed for ${pick} on this fixture connection, which says nothing about a real model.`
                      : `Every build size is qualified for ${pick} on this connection.`}
                  </p>
                )
              ))}
            {confirm === 'series' && plan.length > 0 && (
              <>
                {seriesBlockers.length > 0 ? (
                  <ul className="small">
                    {seriesBlockers.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  <div
                    className="notice"
                    role="group"
                    aria-label="Confirm qualifying every build size"
                  >
                    <ul className="small">
                      {seriesPacket(
                        plan,
                        pick,
                        connection.fixture,
                        requestsLeft,
                      ).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void start('series')}
                    >
                      {plan.length === 1
                        ? 'Start the qualification'
                        : `Start ${plan.length} qualifications`}
                    </button>{' '}
                    <button
                      type="button"
                      className="text"
                      onClick={() => setConfirm(null)}
                    >
                      Not now
                    </button>
                  </div>
                )}
              </>
            )}
            {fromRow && confirmOne}
            {more.length > 0 && (
              <details
                open={moreOpen || (!!offer && !fromRow)}
                onToggle={(e) => setMoreOpen(e.currentTarget.open)}
              >
                <summary>
                  More benchmarks (older versions, stress tests, thesis tasks)
                </summary>
                <div className="inline-form">
                  <label
                    htmlFor={`b-bench-${connection.id}`}
                    className="inline"
                  >
                    Benchmark
                  </label>
                  <select
                    id={`b-bench-${connection.id}`}
                    value={offer && !fromRow ? offer.id : ''}
                    onChange={(e) => {
                      setBench(e.target.value);
                      setConfirm(null);
                    }}
                  >
                    <option value="">Choose a benchmark</option>
                    {(['other', 'thesis'] as const).map((g) => (
                      <optgroup
                        key={g}
                        label={
                          g === 'thesis'
                            ? 'Thesis AI-only run (run once each by its protocol)'
                            : 'Older versions and stress tests'
                        }
                      >
                        {more
                          .filter(
                            (b) =>
                              (g === 'thesis') ===
                              (AI_RUN_TASK_IDS as readonly string[]).includes(
                                b.id,
                              ),
                          )
                          .map((b) => {
                            const l = latestRecord(records, pick, b.id);
                            return (
                              <option key={b.id} value={b.id}>
                                {b.label}
                                {l ? ` · ${l.state.replace('_', ' ')}` : ''}
                              </option>
                            );
                          })}
                      </optgroup>
                    ))}
                  </select>
                </div>
                {offer && !fromRow && (
                  <>
                    <p className="small">{benchmarkUse(offer)}</p>
                    {confirm === 'one'
                      ? confirmOne
                      : !running && (
                          <button
                            type="button"
                            className="secondary"
                            disabled={busy || !pick}
                            onClick={() => ask(offer.id)}
                          >
                            {latest?.state === 'qualified'
                              ? 'Qualify again'
                              : 'Qualify with this benchmark'}
                            {` (up to ${offer.max_requests} plan requests)`}
                          </button>
                        )}
                  </>
                )}
              </details>
            )}
          </>
        )
      )}
      {running && (
        <div className="qualify-row" role="group">
          <span>
            {recordLine(running, prompts)}.{' '}
            {running.reason
              ? running.reason
              : running.executing
                ? 'Building now; this can take several minutes an attempt and carries on if you leave this page.'
                : 'Waiting for the studio to pick it up.'}
            {running.queued.length > 0 &&
              ` Then, if it qualifies: ${running.queued.map(label).join(', then ')}.`}
          </span>
          <button
            type="button"
            className="secondary"
            disabled={busy}
            onClick={() => void stop(running)}
          >
            {running.queued.length ? 'Stop the series' : 'Stop'}
          </button>
          <ul className="small">
            {running.attempts.map((a) => (
              <li key={a.id}>{attemptLine(a)}</li>
            ))}
          </ul>
        </div>
      )}
      {records.some((r) => r.state !== 'running') && (
        <details>
          <summary>
            Past build qualifications here (
            {records.filter((r) => r.state !== 'running').length})
          </summary>
          <ul>
            {records
              .filter((r) => r.state !== 'running')
              .map((r) => (
                <li key={r.id}>
                  {recordLine(r, prompts)}
                  {r.reason && r.state !== 'qualified' && (
                    <span className="small"> · {r.reason}</span>
                  )}
                  {r.queued.length > 0 && r.state !== 'qualified' && (
                    <span className="small">
                      {' '}
                      · the series stopped here, so{' '}
                      {r.queued.map(label).join(' and ')} did not run
                    </span>
                  )}
                  {r.queue_note && (
                    <span className="small"> · {r.queue_note}</span>
                  )}
                  {r.evidence && (
                    <span className="small"> · evidence: {r.evidence}</span>
                  )}{' '}
                  {r.attempts.length > 0 && (
                    <button
                      type="button"
                      className="text"
                      aria-expanded={open === r.id}
                      onClick={() => setOpen(open === r.id ? '' : r.id)}
                    >
                      {open === r.id ? 'Hide attempts' : 'Show attempts'}
                    </button>
                  )}
                  {open === r.id && (
                    <ul className="small">
                      {r.attempts.map((a) => (
                        <li key={a.id}>
                          {attemptLine(a)}
                          {a.result?.bars.length ? (
                            <ul>
                              {a.result.bars.map((b) => (
                                <li key={b.key}>
                                  {b.passed ? 'Passed' : 'Missed'}: {b.detail}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
          </ul>
        </details>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
