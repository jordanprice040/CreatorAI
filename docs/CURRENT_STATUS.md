# Current status

This is the one authoritative page for the current state and the next work. Keep it short and
replace it in place; history goes in the dated sections of
[build status](../tracking/BUILD_STATUS.md), not here.

**As of main `2188b25` (PR #263, November 30, 2026).**

## Numbers: check the registries, not this page

These were true at the commit above. Before you assign a number, check the source of truth on
the branch you start from **and** the open pull requests, because parallel threads claim numbers
too:

- **Migrations:** the highest `version:` in `packages/db/src/migrations.ts` (84 at `2188b25`; next
  free 85). Migrations 42, 71, 75, 76, 77 and 83 are unused, and 76 stays reserved for later F11
  slices.
- **ADRs:** the highest `ADR-` number in `tracking/DECISIONS.md` (ADR-0143 at `2188b25`; next free
  ADR-0144).

## Where things are

- **Release:** 0.1.9 (tester build from `9940601`, PostgreSQL 18.6 included) is the latest
  published release, as `v0.1.9` on the private releases repository, which the in-app updater
  reads, and on this repository's releases page. 0.1.10 is built and installed on both of
  Jordan's PCs but is **not published**: by owner decision (November 30) its version-bump branch
  `release/desktop-0.1.10` goes to GitHub now and nothing is published until after the defense.
  Builds are unsigned, so they go with their SHA-256 hash only to close friends; a code-signing
  certificate comes before anyone wider (owner decision, November 22).
- **Feature freeze until December 2** (owner decision, November 30): no new features before the
  defense; docs and fixes the defense needs only.
- **Jordan's main PC:** dev studio (worktree `C:\dev\creator_agent_mainrun`) and installed app
  0.1.10 are both at schema 84 (November 30). The dev studio is left stopped so the installed app
  keeps its ports.
- **Jordan's second PC:** dev studio and installed app 0.1.10 at schema 84. It ran the thesis
  AI-only run (ADR-0133) and requalified GPT-6 Astra on web-discovery-v3 and for all build sizes
  (ADR-0140, ADR-0141; November 29).
- **Checks:** GitHub Actions runs on pull requests again: a Linux check and `pnpm test:db` job
  (limit 30 minutes) and a Windows contracts and database job (limit 40 minutes), green on main
  since #259 and #263 merged. Pull requests are still also checked locally (typecheck,
  `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL). In the cloud container 5
  PowerShell-wrapper tests fail because PowerShell is not installed. Rust desktop tests have not
  run on Windows since F4 and N3 landed.
- **Thesis:** defense December 2, 2026; submission December 7, 2026. Engineering thesis on executed
  evidence plus one small frozen AI-only run, reported alone (ADR-0133). Draft 3 and Section 6
  are merged (#269, #271). The defense deck and demo script were refreshed November 29.

## Open work

- **Open pull requests:** none on November 30 (#1 to #274 are merged). Check GitHub for the live
  list.
- **Before the defense:** a final pass of the deck and demo script against current main.
- **After the defense:** publish 0.1.10; Codex's medium findings (desktop bundle staging copies
  untracked config files; Linux CI recovery tests should fail, not skip, without
  `CREATOR_PG_BIN`); on Windows main, the checkout-bounds test ("Connection terminated") and
  "recipes do not cross" where a real WSL2 sandbox exists.
- **Needs Jordan's PC or typed OK:** a real file drag (#256) and Use as evidence; the P32 rerun
  (repository creation, push, pull request, checks); N3 check 13 with `cargo test` on Windows;
  F11 slice 2.
- **Uncommitted PC evidence:** the P13 live autopilot run folders (November 14–15) named in
  `docs/thesis/EVIDENCE.md` E13.
- **Then:** the owner's choice between a short P17 acceptance walk and build phase 2 (B5 PyPI
  packages first).

## Next eligible prompt

The defense (December 2), then thesis submission (December 7). Do not automatically install,
publish, run a live provider, or advance the pilot or thesis. Accepted owner decisions and
existing scoped grants remain authoritative.

## More detail, only when the task needs it

- What the studio does, and the capability matrix:
  [snapshot at `7f75907`, November 22](CURRENT_STATUS_HISTORY_2026-11-22.md) (features merged
  since then are listed in the dated sections of build status).
- Each package's record: dated sections of [build status](../tracking/BUILD_STATUS.md) and
  [session handoff](../tracking/SESSION_HANDOFF.md).
- Each decision: [decisions](../tracking/DECISIONS.md); owner rules are there too.
- Older status pages: [November 4 pre-repair](CURRENT_STATUS_HISTORY_2026-11-04.md) and the
  repository history.
