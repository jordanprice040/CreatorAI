# Thesis AI-only run, 2026-11-28 (ADR-0133)

Evidence for the frozen thesis AI-only run, exported after the run under
[docs/thesis/AI_ONLY_RUN_PROTOCOL.md](../../../docs/thesis/AI_ONLY_RUN_PROTOCOL.md) section 6,
steps 5 and 6.

| File | What it is |
| --- | --- |
| `records/recipe-qualification-<benchmark_id>.json` | The six build qualification records, each exactly the `RecipeQualificationRecord` the app's API returns, attempts included |
| `plan-requests.json` | Every plan request on the run's connection that started 2026-11-28 09:50–10:20 UTC, plus the budget reservations in that window (there are none). No prompt or answer text, no hashes of them, no credential references |
| `analysis.json`, `analysis.md` | Output of `node scripts/ai-run-analysis.mjs analyze records --opened 2026-11-21T01:15:10Z --connection 731d0422-1f5f-4505-be98-295c5f6bfcb0` (with `--markdown` for the .md) |

## Protocol

- Protocol v1 (`thesis-ai-only-run-v1`). Anchor: `config/thesis-ai-run/PROTOCOL.json`,
  SHA-256 `193f12624926d257c2b49e8ada1fa57b54d4b524111e7a020b880cc0c87583fc`.
- The freeze merged as `2f0ac3ca` at 2026-11-21T01:15:10Z. The window opens then and closed
  2026-11-28T11:59:59.999Z.
- `node scripts/ai-run-analysis.mjs verify`, run on this branch (from `origin/main` `22cc9046`)
  before the export:

  ```json
  {
    "frozen": true,
    "problems": []
  }
  ```

## Where

- Jordan's second PC ("jordan"), installed Creator Agent app 0.1.9, built 2026-11-22 from `main`
  `9940601a` (`source_dirty` false), with bundled PostgreSQL 18.6.
- ChatGPT plan connection `731d0422-1f5f-4505-be98-295c5f6bfcb0`, model `gpt-6-astra`, per-request
  input cap 128000 characters (`max_input_chars` in every record).

## Deviations

**DEVIATION 1 (location).** The protocol names the dev studio on the main PC, which was not
reachable within the window. The run used this PC's installed app instead. The builder and
reviewer prompts did not change between `2f0ac3ca` and `9940601a`: `git diff 2f0ac3ca 9940601a --
packages/domain/src/build-roles.ts` is empty. The records also carry the prompt hashes analyze
checks (`analysis.json` under `route`): builder
`1417735c421c97fa9c5626f6fe027fbf9fc8893a0f76dc5b5031c3de23d9bb7e`, reviewer
`9e1cc6b4184526512d4cafa6f0f7f450579935c0bacaa3f17c558b1d2908f99c`.

**DEVIATION 2 (backup).** The pre-run backup in step 2 was not taken. There was no database
access before the window closed. A backup was taken after the run:
`C:\CreatorAgentBackups\creator_studio-post-ai-run-20261129T042441Z.dump` (pg_dump custom format,
1,893,862 bytes, 1351 TOC entries, taken 2026-11-29T04:24:41Z). It stays on that PC and is not
in the repository.

**Note on how the database was read (export only, after the run).** The app's log shows Windows
ended the app at 2026-11-28T12:02:53Z (exit code 0x40010004), after the run and after the window
closed. The app was not started again. With Jordan's OK, its bundled PostgreSQL alone was started
the way the app starts it (same data folder, port 55440, 127.0.0.1 only), without the studio
service or worker. That way no queued work could resume and no model request could be sent.
PostgreSQL's automatic crash recovery replayed one short WAL record and lost nothing (the last
checkpoint was at 2026-11-28 10:14:52 UTC). Every session was read-only:
`default_transaction_read_only=on`, and the export ran inside `BEGIN TRANSACTION READ ONLY`,
ending in rollback. PostgreSQL was then stopped cleanly. No row was changed. The only writes were
PostgreSQL's own recovery, checkpoint and shutdown records.

## Jordan's statements (verbatim)

- 2026-11-28T09:46:25Z: "I raised the cap to 200 for the daily one. Extra usage is turned off and I OK the live run on this PC"
- 2026-11-29T02:39:49Z: "I OK reading the apps database"

## How it was run

Claude drove the app's own **Models > ChatGPT plan > Qualify building** screen by screen control
(computer use). It ran one task at a time in the frozen order, with model `gpt-6-astra`, and
waited for each record to end before starting the next. There were no stops, no restarts and no
other use of the connection during the run. The plan counter read 116/200 before and 130/200
after, which matches the 14 requests below.

Earlier that day, at 09:39 UTC, a `p14-larger-ledgercheck-v6` qualification ran on the same
connection (record `ccd929c7-0449-410c-855b-3e2cb47e11d3`, started 09:34, finished 09:39 UTC).
It is not part of this run, its record is not exported, and its requests are outside the window.

## How the records were exported

The records came from the app's own store code, `recipeRecords` in
`packages/db/src/recipe-qualification-store.ts`, the function `getRecipeQualification` uses. It
was called against the app's database inside a read-only transaction. That code was the built
`dist` of a checkout whose `packages/db`, `packages/contracts` and `packages/domain` source is
identical to `9940601a`, the app's build commit. So each file is the 0.1.9 record shape. (Newer
`main` adds `queued` and `queue_note`, which 0.1.9 does not return.) Every record passed
`RecipeQualificationRecordSchema` from `packages/contracts` before it was written. Each file is
the record's `JSON.stringify` with two-space indent.

| Benchmark | Record id | Started (UTC) | Finished (UTC) | State |
| --- | --- | --- | --- | --- |
| ai-run-loans-v1 | b3824117-b22a-49bf-97ae-ff8703ca6f5a | 09:55:53 | 09:58:02 | qualified |
| ai-run-tickets-v1 | 27d55fc1-f095-49ad-952a-937708113cc7 | 09:58:57 | 10:01:04 | qualified |
| ai-run-fares-v1 | 4a21749f-b460-45ad-9b4b-0e1ff88dabb8 | 10:01:50 | 10:04:30 | qualified |
| ai-run-shifts-v1 | dc0db41f-af2b-4cb1-935b-161c2f9908ff | 10:04:45 | 10:06:09 | qualified |
| ai-run-grades-v1 | 4dba10d0-672a-4501-8e0b-45a21c990016 | 10:06:47 | 10:08:18 | qualified |
| ai-run-recipe-v1 | 7baa9ce8-5913-4767-904c-d751661543b0 | 10:08:51 | 10:10:13 | qualified |

These are all the records with these benchmark ids in the database: six, one per task.

## Results

From `analysis.md` (analyze exit 0, `ok: true`, no problems, no deviations):

Primary: 6 of 6 tasks completed (small 3 of 3, larger 3 of 3).

| Task | Scale | Outcome | First failed bar | Requests | Repairs | Minutes | Extended cases |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ai-run-loans-v1 | larger | completed | - | 2 | 0 | 2.1 | 23/23 |
| ai-run-tickets-v1 | larger | completed | - | 2 | 0 | 2.1 | 23/23 |
| ai-run-fares-v1 | larger | completed | - | 4 | 1 | 2.7 | 24/24 |
| ai-run-shifts-v1 | small | completed | - | 2 | 0 | 1.4 | 17/17 |
| ai-run-grades-v1 | small | completed | - | 2 | 0 | 1.5 | 18/18 |
| ai-run-recipe-v1 | small | completed | - | 2 | 0 | 1.4 | 18/18 |

Requests 14, repair rounds 1, build minutes 11.2. Extended held-out cases 123/123 over 6 packages.

### Plan requests (09:50–10:20 UTC, this connection)

- 14 plan requests, all `completed`, all `gpt-6-astra`, purpose `task`: 7 `patch_build`
  (builder) and 7 `independent_review` (reviewer). There is one builder/reviewer pair per task,
  and two pairs for `ai-run-fares-v1` (its one repair round).
- Every request links to an attempt of one of the six records (`recipe_attempt_id`). None in the
  window belongs to anything else.
- 11,622 output tokens in total. The store records no input token counts.
- No budget reservations in the window (plan requests are covered by the plan, not a budget
  envelope).

### Problems

None. `analyze` reported no problems and no deviations, and no record was edited.
