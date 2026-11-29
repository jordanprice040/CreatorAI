# Qualify building by build size — browser walk (ADR-0141, fixture)

`walk.mjs` starts the real API and the built web app on a throwaway database (reviewer ports
4330/5183/4340), with a loopback stand-in for the ChatGPT plan whose builder answers with the
reference solution of the benchmark it is building (web or larger Python, told apart by the QA
runtime in its packet) and whose reviewer approves, and the test-double executor for the
qualification harness. **Not isolation evidence and not a live qualification**: no real model,
plan or worker ran, and every record is labelled fixture.

Results are in `walk.json` (steps, page errors, axe-core WCAG 2.2 A/AA on the section in each state).

| Screen                           | What it shows                                                                                                          |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `screens/01-before-roles.png`    | Rows by build size before the builder and reviewer qualify; "Qualify for all build sizes" lists what blocks it.        |
| `screens/02-all-confirm.png`     | The series packet: which sizes in which order, usual and most plan requests, room under today's cap. Nothing sent yet. |
| `screens/03-series-running.png`  | Larger Python running, web queued behind it ("Then, if it qualifies"), one Stop for the series.                        |
| `screens/04-all-qualified.png`   | Both sizes passed (on a fixture connection) with no second press; past records folded.                                 |
| `screens/05-more-benchmarks.png` | Older versions, stress tests and thesis tasks under "More benchmarks", each saying what it is for.                     |
| `screens/08-phone.png`           | 390 px: no sideways scroll.                                                                                            |

Not walked here: the Build page's "Qualify for larger builds" / "Qualify for web builds" buttons (they show
only for a plan-connection builder, and a fixture workspace offers only the fixture builder; the opening logic
is a few lines in `qualify-target.ts`, `models.tsx` and `qualify-building.tsx`, checked by typecheck only). The
series rules (next size only after a pass, a failure ends it, a refused start is recorded, only label-lifting
benchmarks) are covered end to end in `tests/src/recipe-qualification.test.ts`; the row and packet rules in
`tests/src/web-build-qualification.test.ts`.
