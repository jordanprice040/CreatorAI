# Current status

This is the one authoritative page for the current state and the next work. Keep it short and
replace it in place; history goes in the dated sections of
[build status](../tracking/BUILD_STATUS.md), not here.

**As of main `80b9e0b` (PR #271, November 29, 2026).**

## Numbers: check the registries, not this page

These were true at the commit above. Before you assign a number, check the source of truth on
the branch you start from **and** the open pull requests, because parallel threads claim numbers
too:

- **Migrations:** the highest `version:` in `packages/db/src/migrations.ts` (84 at `80b9e0b`; next
  free 85). Migrations 42, 71, 75, 76, 77 and 83 are unused, and 76 stays reserved for later F11
  slices.
- **ADRs:** the highest `ADR-` number in `tracking/DECISIONS.md` (ADR-0143 at `80b9e0b`; next free
  ADR-0144).

## Where things are

- **Release:** 0.1.9 (tester build from `9940601`, PostgreSQL 18.6 included) is published as
  `v0.1.9` on the private releases repository, which the in-app updater reads, and on this
  repository's releases page. It is unsigned, so it goes with its SHA-256 hash only to close
  friends; a code-signing certificate comes before anyone wider (owner decision, November 22).
- **Jordan's main PC:** the dev studio (worktree `C:\dev\creator_agent_mainrun`) and the installed
  app were last recorded at schema 79, so both need migrations 80 to 84 before they run current
  main.
- **Jordan's second PC:** installed app 0.1.9. It ran the thesis AI-only run (ADR-0133).
- **Checks:** GitHub Actions is refused for billing, so pull requests are checked locally
  (typecheck, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL). In the cloud
  container 5 PowerShell-wrapper tests fail because PowerShell is not installed. Rust desktop
  tests have not run on Windows since F4 and N3 landed.
- **Thesis:** defense December 2, 2026; submission December 7, 2026. Engineering thesis on executed
  evidence plus one small frozen AI-only run, reported alone (ADR-0133). Draft 3 and Section 6
  are merged (#269, #271).

## Open work

- **Open pull requests (November 29):** #259 (Windows test fixes), then #263 (Windows CI fixes,
  stacked on #259; retarget to main after #259 merges); #273 (Start build honors the own-click
  approval the page showed); the plain qualification results PR (Qualify building says what the last
  run did and the next step). Check GitHub for the live list.
- **Defense deck:** the AI-only run slide from thesis Section 6.
- **Needs Jordan's PC or typed OK:** migrations 80 to 84 on the main PC; GPT-6 Astra
  requalification on web-discovery-v3 (ADR-0140) and qualifying all build sizes (ADR-0141); the
  in-app update to 0.1.9, then a real file drag (#256) and Use as evidence on schema 81; the P32 rerun (repository creation, push,
  pull request, checks); N3 check 13 with `cargo test` on Windows; F11 slice 2.
- **Uncommitted PC evidence:** the P13 live autopilot run folders (November 14–15) named in
  `docs/thesis/EVIDENCE.md` E13.
- **Then:** the owner's choice between a short P17 acceptance walk and build phase 2 (B5 PyPI
  packages first).

## Next eligible prompt

Finish #259 and #263 in their own threads, then the defense deck slide. Do not automatically
install, publish, run a live provider, or advance the pilot or thesis. Accepted owner decisions
and existing scoped grants remain authoritative.

## More detail, only when the task needs it

- What the studio does, and the capability matrix:
  [snapshot at `7f75907`, November 22](CURRENT_STATUS_HISTORY_2026-11-22.md) (features merged
  since then are listed in the dated sections of build status).
- Each package's record: dated sections of [build status](../tracking/BUILD_STATUS.md) and
  [session handoff](../tracking/SESSION_HANDOFF.md).
- Each decision: [decisions](../tracking/DECISIONS.md); owner rules are there too.
- Older status pages: [November 4 pre-repair](CURRENT_STATUS_HISTORY_2026-11-04.md) and the
  repository history.
