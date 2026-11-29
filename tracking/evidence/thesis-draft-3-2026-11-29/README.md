# Thesis draft 3 evidence (November 29, 2026)

Records made for `docs/thesis/` draft 3 (E20). Cloud container only: nothing ran on Jordan's PC, no real
database (installed app, dev studio) was touched, no model was called and nothing was spent.

## Full test run on main `22cc904` (E20)

Run on November 29, 2026, 03:41–04:05 UTC, in the cloud container on main
`22cc9046e07d7eae2d884d95204c6e7706eeb0ba`. The working tree held only this PR's documentation changes
(`docs/thesis/`, `tracking/BUILD_STATUS.md`, `tracking/SESSION_HANDOFF.md`), none of which is read by a test.
Node 22.23.5, pnpm 11.25.0, PostgreSQL 16 on loopback with a throwaway superuser role; the tests created and
dropped their own databases. Command:
`CREATOR_PG_BIN=/usr/lib/postgresql/16/bin CREATOR_TEST_DATABASE_URL=postgres://…@127.0.0.1:5432/postgres pnpm test:db`.
The log's first line is `git rev-parse HEAD`, taken just before the run.

Result ([test-db.log](test-db.log), SHA-256 `63b3ffc066c5f9922a50a620f03047c9bb30878016c3501ffed245fa8432f437`):
**1,576 tests, 1,544 pass, 5 fail, 27 skipped**, 0 cancelled, in 1,429 s. The 5 failures are the known
PowerShell-wrapper tests (466, 484, 930, 934, 1029: "real PowerShell wrapper rejects wrong home…" and "actual
wrapper refuses old combined approval…"), which need PowerShell, not installed in the container. Because
`pnpm test` stopped on those failures, `pnpm test:dev-safety` did not run. The 27 skips are tests whose
prerequisites are absent here: the pinned Codex binary (8), the opt-in real isolation or WSL2 gates (14), a pinned
headless browser, a Claude Code executable and a built Windows executable, and two without a stated reason. With
`CREATOR_PG_BIN` set this time, the backup and upgrade-rehearsal tests that draft 2 had to rerun separately ran in
the full suite. No Windows, Rust desktop or real-worker test ran.

An earlier attempt the same night (02:41 UTC) used a role that could create databases but was not a superuser.
The backup test F1-1 then failed with `permission denied to set parameter "session_replication_role"` (42501), and
the run stalled after 167 tests until it was stopped at its one-hour limit. It was not counted; the run above
repeated it with a superuser role on the same commit.
