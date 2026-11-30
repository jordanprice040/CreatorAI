# Build status — dated record

> **Not the current status.** The one authoritative current page is
> [docs/CURRENT_STATUS.md](../docs/CURRENT_STATUS.md). The "Snapshot" and "Next eligible prompt" sections
> just below describe main `575fa2a` (November 29, 2026) and are not kept up to date. Read the dated sections
> only when a task needs a package's history; check numbers against the registries, not this file.

Current source: main `575fa2a` (PR #270, November 29), which includes every merged PR through #264 and #266 to #270
(#262 was merged into a stale branch and reopened as #264). Schema **84** once #265 lands (migrations 42, 71, 75, 76, 77 and 83
are unused; 76 stays reserved for later F11 slices). #265 (ADR-0143, migration 84) is merged with this section, so
the next free migration is **85** and the next free ADR is **0144**. **Release 0.1.9** (the tester build from
`9940601`, with PostgreSQL 18.6 included) is published as `v0.1.9` on the private releases repository, which the
in-app updater reads, and on this repository's releases page; the deliberately broken `v0.1.7` is deleted (Jordan,
November 22). The dev studio (worktree `C:\dev\creator_agent_mainrun`) and the installed app on Jordan's main PC were
last recorded at schema 79, so both need migrations 80 to 84 before they run current main; Jordan's second PC has the
installed 0.1.9 app. This top section was refreshed on November 29 after #258, #260, #261, #264 and #265 to #270
merged; the November 22 version it replaced is in the repository history (main `22cc904`). Dated sections below are
the record of each package and are appended to, not rewritten.

## Snapshot at main `575fa2a` (November 29, 2026)

| Area                                                        | State on main                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| November 5 plan P00–P10, P14, P16, P18–P22                  | Merged (see the November 10 table in history); P22 live checks passed November 10–11                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| P11 committee staging                                       | Design and tester accounts merged; deploy waits on owner decisions D1–D9                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| P12 online discovery                                        | Merged (ADR-0086); Search the web ran live on the dev studio at $0                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| P13 autopilot, P33 automation levels                        | Merged (ADR-0092, ADR-0099, ADR-0100, ADR-0111); three live reruns on the dev studio; software still stops at the spec                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| P15 larger software / build plan phase 1 (B1–B4)            | Merged: in-app build qualification (ADR-0105), model-drafted specs (ADR-0107), Build page timeline, builder/2 (ADR-0109). GPT-6 Astra qualified as builder; it passed `p14-xl-v1` 3/3 on November 17 ($0; evidence committed in `tracking/evidence/p14-xl-v1-live-qualify-2026-11-17/`; by owner decision it lifts no trial label). Claude route: small builds only (ADR-0112)                                                                                                                                                                                                                                                                                                                                                                                          |
| Build plan phase 2 (B5–B9) and phase 3 (B10–B13)            | Not started                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| P17 integrated acceptance                                   | Not started (open notes: first-run "No workspace yet" card; ADR-0071 L-4/L-5 blocker text)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| P23–P34 installed-walk fixes, final and whole-app UX passes | Merged; P32 listed below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| S0 studio spending manager                                  | Merged (ADR-0113)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Feature ideas F1–F13                                        | All merged; F4 proven live; F11 only slice 1 (design, ADR-0127; defaults confirmed November 17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Notifications N1–N3                                         | Merged (ADR-0116, ADR-0130, ADR-0131); N3 not yet seen on Windows                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| P32 GitHub App                                              | Merged (ADR-0132). Live trial November 17: create, install, verify, branch and issue passed; push, pull request and checks untested; repository creation got a 403 whose cause is unproven                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| F4 in-app updates                                           | Merged (ADR-0128, #239, #243, #245, #246). **Proven live on Jordan's PC on November 19** (rerun 2): a broken 0.1.7 rolled back on the first attempt; a forced Windows restart during the 0.1.8 update ended `update_confirmed`; the installer preselected "Do not uninstall". Evidence: `tracking/evidence/f4-live-trial-2026-11-17/`. The first real release, 0.1.9, is published; the in-app update from 0.1.8 to 0.1.9 has not been run yet                                                                                                                                                                                                                                                                                                                          |
| Tester installer (#252)                                     | Merged November 22 (ADR-0135). The installer includes PostgreSQL 18 with the Visual C++ runtime and licence notices, so a tester installs nothing else. 0.1.9 built on Jordan's PC (SHA-256 `ADFFEFFF…1463`) and passed a clean-machine check in Windows Sandbox (Jordan, November 22). Tester steps: `docs/TESTER_GUIDE.md`                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Uploads as evidence (#253)                                  | Merged November 22 (ADR-0134, migration 80): an uploaded text document becomes a source with **Use as evidence**, and its passages can be cited in claims like a fetched page's                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Claim tag links (#254)                                      | Merged November 22: "C1", "C2" … in run results, Explore, Decide and packet lists link to the claim and preview it; copies inside saved alternatives (Library, Decide) stay plain text                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Standard view simplified (#255)                             | Merged November 22 (owner decision, no ADR): explanations fold to one line, long summaries and seven sections fold closed, and Library is listed in Standard                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Drop anywhere (#256)                                        | Merged November 22: the installed app's studio window no longer takes file drops away from the page; a real drag in the installed 0.1.9 app is not yet tried                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Demo seed names (#240)                                      | Merged November 19                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| README to 0.1.9 (#258)                                      | Merged November 22: README and docs describe release 0.1.9                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Hands-off self-sufficiency (#260)                           | Merged November 28 (ADR-0139, no migration): Hands-off goes past recorded problems and full ties, and stop cards name the stop                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Decide without the busywork (#261)                          | Merged November 28 (ADR-0138, migration 81): owner gate override in Decide (warned, recorded, never by an autopilot), validation plans, "Decide for me", and a build covered by the option's humility review                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Web search limit (#264)                                     | Merged November 28 (ADR-0140, no migration): the scout is told its search limit, "Searches per web search" is 1 to 10, and the benchmark is web-discovery-v3. GPT-6 Astra must qualify again on web-discovery-v3 (live plan requests, Jordan's typed OK) before web search runs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Qualify by build size (#267)                                | Merged November 29 (ADR-0141, migration 82): building is qualified by build size, with one series for all sizes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| "Draft the spec, I freeze it" (#266)                        | Merged November 29 (ADR-0142, no migration): Hands-off drafts a software option's spec, and only a person freezes it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Approve with my own click (#265)                            | Merged November 29 (ADR-0143, migration 84): with the setting on, pressing Start build is the build's one approval                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Thesis (T14–T19)                                            | Scope chosen November 19: engineering thesis on executed evidence plus a small frozen AI-only run reported alone; the three-arm study is future work. Draft 3 (`docs/thesis/`, #269) describes main `22cc904` with a fresh full test run. The AI-only run (ADR-0133) ran on November 28 and its evidence is committed (#270, `tracking/evidence/thesis-ai-run-2026-11-28/`): the frozen analysis reports 6 of 6 tasks completed, 14 plan requests, 1 repair round and 123/123 extended held-out cases, with the run's location (the second PC's installed 0.1.9 app) recorded as a deviation. Section 6 of the thesis reports that analysis, its setup and all four recorded deviations (#271). **Defense December 2, submission December 7**; see `context/ROADMAP.md` |

Owner rules (`tracking/DECISIONS.md`): the installer defaults to "Do not uninstall"; an update never restarts the PC
by itself (if one ever needs a restart, the app asks first and offers a later option); the uninstaller has no
"delete the application data" box. Unsigned tester installers, sent with their SHA-256 hash, go only to close
friends; a code-signing certificate is bought before the installer goes to anyone wider (November 22).

Checks: GitHub Actions is still refused for billing, so every PR is checked in the cloud on Linux only (typecheck,
format, `pnpm test:db` on a throwaway PostgreSQL, with the 5 known PowerShell-wrapper failures). Rust desktop tests
have not run on Windows since F4 and N3 landed.

Open items:

- **Open pull requests (each records its own section when it merges):** #259 (Windows test fixes), and #263 (Windows
  CI fixes, stacked on #259; retarget to main after #259 merges).
- **Thesis AI-only run (ADR-0133):** run and analysis committed (#270); thesis Section 6 and E19 report them
  (#271). Next: update the deck slide from Section 6.
- **Web search requalification:** GPT-6 Astra on web-discovery-v3 (ADR-0140). Needs Jordan's typed OK.
- **Migrations on the PC:** the dev studio and the installed app need migrations 80 to 84.
- **P32 live rerun:** repository creation, push, pull request and checks on a new private test repository (dev
  studio). Needs Jordan's typed OK. Turning live GitHub on in the installed app is a separate owner decision.
- **N3 on Windows:** check 13 (tray notification, click from the pop-up and from Action Center) and `cargo test` on
  Windows. Needs a build Jordan installs and launches.
- **F11 slice 2:** a read-only hardware and Ollama check on the PC. Needs Jordan's typed OK.
- **0.1.9 on Jordan's PC:** the in-app update from 0.1.8 to 0.1.9, then a real file drag into the installed app
  (#256) and Use as evidence on schema 81.
- **Uncommitted PC evidence:** the P13 live autopilot run folders (November 14–15) named in `docs/thesis/EVIDENCE.md` E13. The `p14-xl-v1` live qualification is already committed (`1c73302`).
- **Optional, Jordan's:** the B3 desktop preview look; the ChatGPT web requalification OK.
- **The web qualification record** lives in source against the dev studio's connection id, so it may not apply to
  the installed app's connection.

## Next eligible prompt (snapshot at `575fa2a`)

Docs and owner decisions are current as of November 29. Next, in order: finish the open pull requests (#259 and #263)
in their own threads; the deck slide for the AI-only run from thesis Section 6 before the December 2
defense; the loose ends above that need Jordan's PC or typed OK (migrations 80 to 84 on the PC, web-discovery-v3
requalification, 0.1.9 in-app update and file drag, P32 rerun, N3 check 13 with `cargo test`, F11 slice 2); then the
owner's choice between a short P17 acceptance walk and build phase 2 (B5 PyPI packages first). Do not automatically
install, publish, run a live provider or advance the pilot or thesis. Accepted owner decisions and existing scoped
grants remain authoritative.

## November 30 update — status page refreshed after #259, #263 and #274 (docs only, no migration or ADR)

`docs/CURRENT_STATUS.md` now describes main `2188b25`: no open pull requests, GitHub Actions running Linux and Windows jobs on pull requests, both of Jordan's PCs at schema 84 with 0.1.10 installed, and GPT-6 Astra requalified. Owner decisions recorded (Jordan, November 30): push `release/desktop-0.1.10` to GitHub but publish no release until after the December 2 defense, and a feature freeze until December 2. Checks: `pnpm format:check` on the changed files.

## November 29 update — plain qualification results (ADR-0141 follow-up, no migration or ADR)

After "Qualify for all build sizes" the owner could not tell whether it worked: larger Python had qualified, but the Web pages row showed the studio's raw infrastructure error (no reviewed headless browser in WSL). Models › Qualify building now opens with a "Last qualification run" box for the chosen model: each size the run covered (qualified, did not qualify, stopped before a verdict, did not start, or did not run) with the reason in plain words and whether it says anything about the model, the plan requests it used, and one next step (for the missing browser: set it up in WSL, see `docs/STATIC_WEB_RECIPE.md`, then press Qualify). The studio's own words sit behind "Details from the studio", on the box and on a size row. The record contract now carries `follows` (the column migration 82 added), so the page can rebuild a series. Checks in the cloud: typecheck, format, 3 new web-rule tests in `tests/src/web-build-qualification.test.ts`, and `pnpm test:db` (counts in the PR). Not walked in the real app; a static preview rendered with the app's styles was checked instead. Review 1 (1 M, 2 L, 2 nits) fixed: the summary covers only build-size runs (a stress test or thesis task lifts no label and stays under past qualifications), a pass on older role prompts or a fixture connection reads as the size row does, a table test covers every stop cause in the studio's own words (alone and wrapped by a twice-stopped attempt) plus the fallback, the failed-on-the-model cause says "pass bars", and the box has no gap before its details.

## November 29 update — Start build honors the approval the page showed (Codex review U03; ADR-0143 amended, no migration)

Start build now sends the own-click settings version the Build page showed (`own_click_version`), and only when the page said pressing it is the approval; the server refuses any version but the current one, so a failed settings read or a change saved in another tab stops the build for approval instead of approving it. Checks: typecheck, format and `pnpm test:db` (see the PR); the ADR-0143 store test covers both cases and fails when the version check is removed. Review of #273 fixes: an API test sends real Start build requests (an old `own_click: true` body is refused with a plain "reload the page" message and records nothing; a stale version stops; the shown version approves and the build verifies), overlapping settings reads keep the one started last, and the ADR wording is updated. Not done: Codex's medium findings (desktop config staging, Linux CI `CREATOR_PG_BIN`) and its agent-rules items.

## November 29 update — Approve with my own click (ADR-0143, migration 84)

Settings › "Approve with my own click" lets the owner make pressing Start build the build's one approval, so a build no grant covers starts at once instead of stopping for "Approve once". Off by default; autopilots, the CLI route, value questions (humility, assumptions, ethics) and every budget, cap and the runtime ceiling are unchanged. Migration 84 (82 is the qualification PR's; 83 is unused). The dev studio and installed app need the migration before they run it. Checks in the cloud: typecheck and format pass; `pnpm test:db` ran 1574 tests, 1537 passed, 32 skipped, 5 failed (the known PowerShell-wrapper tests). The Windows CI job had its 27 known Windows failures and the new test passed there. Review 1 (0 H/M, 2 L, 5 nits) fixed: the "next time" hint shows only for a pending build authorization, the autopilot press and the audit record are tested, and an answer that would not admit the build rolls back.

## November 29 update — thesis Section 6 from the AI-only run (docs only, no migration or ADR)

`docs/thesis/THESIS_DRAFT.md` Section 6 and E19 report the AI-only run (ADR-0133) from the evidence committed in #270 (`tracking/evidence/thesis-ai-run-2026-11-28/`): 6 of 6 completed (3/3 small, 3/3 larger), 14 plan requests, 1 repair round, $0 metered, 123/123 extended held-out cases, in the protocol section 8 wording with its caveats. It also reports the setup `p14-larger-ledgercheck-v6` qualification on the same connection before the first task, the four recorded deviations (installed app on the second PC, which protocol section 5 rules out; no pre-run backup; tasks started by an AI agent by screen control, which could pass nothing but the benchmark and model; database read after the window with Jordan's OK), the daily cap of 200, the worker not named in the records and the step 3 statement. Section 5.2 now says v6 was not run on the Claude route; Section 8 names the third plan connection.

## November 29 update — thesis draft 3 (docs only, no migration or ADR)

`docs/thesis/` draft 3 describes main `22cc904` (schema 81): the tester installer and 0.1.9 (ADR-0135, clean-machine check as an owner report), uploads as evidence (ADR-0134), the November 28 autopilot stop on 0.1.9 and the friction audit, ADR-0136/0137/0139, Decide automation and the owner gate override (ADR-0138), and the web search limit (ADR-0140, web search unavailable until `web-discovery-v3` passes). Open PRs #259, #263 and #265 are listed as work in progress only (Section 5.6, E26); #267 and #266 merged after the snapshot and are listed there too. Section 6 (AI-only run, ADR-0133) stays a placeholder: the run was started on November 28, but no records are exported and the frozen analysis has not run; the deviations known so far (the second PC's installed app, which the protocol rules out; backup after the run; others to check against the records) are named as unverified until the records are committed. Evidence E20–E26 added; the full `pnpm test:db` for draft 3 is in `tracking/evidence/thesis-draft-3-2026-11-29/`. Next: export the AI-only records, commit the frozen analysis, then write Section 6 from it.

## November 29 update — "Draft the spec, I freeze it" (ADR-0142, no migration)

New autopilot setting, part of Hands-off: at a software option chosen for a build, the autopilot asks a model qualified for drafting specs (spec-cases-v2) for the whole spec, saves it unfrozen with the "Drafted by" mark, and stops with one step left for the person: read and freeze it under Build › Spec. With the setting off, or no qualified model, it stops for the person to write the spec, as before, and says why. Planned next steps and the stop card say which. Checks run in the cloud on a throwaway PostgreSQL 16: typecheck, format, new `tests/src/autopilot-spec-draft.test.ts` (setting off, on without a qualified model, on with a Claude Code stand-in: one request, one unfrozen drafted spec, and a later autopilot drafts nothing new). Live use needs a model that has passed spec-cases-v2 on that studio: gpt-6-astra qualified on the dev studio on November 15 (3/3, 5/5 held out); the installed app has not been checked. Not run live here. Review 1 fixes (1 M, 4 L, 4 nits): Stop mid-draft saves nothing (mutation-checked), archived specs are ignored, Planned next checks for a qualified model, the setting is suggested only while off, unpressed calls go back, and the store refuses an autopilot's freeze; the test now also covers a failed draft, Stop mid-draft, a restart that repeats the same press, and an archived spec.

## November 29 update — Qualify building by build size (ADR-0141, migration 82)

Models › Qualify building now lists build sizes (small Python, larger Python, web pages) with what each unlocks, where it stands for the chosen model and a Qualify button each; older versions, stress tests and the thesis tasks sit under "More benchmarks". "Qualify for all build sizes" runs every size that still needs it as one server-side series (migration 82: a record carries the benchmarks queued after it; the next starts with Start's checks only when the one before qualifies). The Build page's trial warnings offer "Qualify for larger builds" / "Qualify for web builds", which open the confirmation on Models. Checked in the cloud on a throwaway database with the fixture plan stand-in ($0): 4 new database tests, 3 new web-rule tests and a browser walk (`tracking/evidence/qualify-build-sizes/`). No live qualification ran; schema becomes 82 when this merges, so the dev studio and installed app need the migration first.

## November 28 update — web search told its search limit (ADR-0140, no migration)

The scout's prompt and input state its search limit (role version 3), and both web search forms have a "Searches per web search" field (1 to 10, the plan route's own bound). The web discovery benchmark is now web-discovery-v3: v2's viewed held-out scout cases became practice and three fresh held-out scout cases test limits 1, 5 and 10; the held-out guard no longer counts a web case's derived input in its key (review of #262). After this merges, web search needs the model qualified again on web-discovery-v3 under Models and connections before it can run: live plan requests, Jordan's typed OK.

## November 28 update — Decide without the busywork (ADR-0138, migration 81)

Owner gate override in Decide (warning, reason and confirmation; recorded on the selection and as `selection.gate_overridden`; never by an autopilot), validation plans (proposals) for custom software taken to validation, the autopilot carrying "Validate before building" on instead of stopping, the "Decide for me" autopilot setting (part of Hands-off), and a build covered by the option's humility review from Decide. Checks run in the cloud on a throwaway PostgreSQL: typecheck, format, new `tests/src/gate-override.test.ts` (3 tests, mutation-checked on the freeze and humility paths) and two ADR-0138 tests in `autopilot.test.ts`. Built on PR #260's branch. Review 1 fixes: overrides in the project report, the override names the options it passes, the runbook export reports the option's review, editor/tester refusal, a changed gate reason blocking the freeze, and Decide for me leaving an overridden choice alone are tested (gate-override.test.ts now 4 tests).

## November 28 update — Hands-off self-sufficiency from the friction audit (ADR-0139, no migration)

Audit phases A and B ran in the cloud (throwaway database, fixture provider, $0; scripts and screenshots in `tracking/evidence/autopilot-friction/`, findings in the plan doc). Fixed: Hands-off goes on with an already-recorded problem instead of stopping at thin evidence, the fixed tie order ends with the option that builds least and then the title, stop cards name the stop kind with the right button, and Automate the rest defaults to a new run. Still open: telling the web search model its search limit plus a "Searches per web search" field (own PR; requalification needs Jordan's typed OK), and phase C (a live run, needs his OK).

## November 28 update — autopilot stops on an open plan request (ADR-0136, ADR-0137, no migration)

Jordan's autopilot on 0.1.9 stopped on a plan request with an unknown outcome and told him to look under Approvals. Now that stop is its own kind (`open_request`): the card says what blocks it and opens Models and connections at the request to close, Continue is refused until the request is closed instead of trying the step again, and other connection stops (caps, setup, end time) no longer point at Approvals either. The settings say that Hands-off leaves quote-checked web claims to the owner and list what still stops an autopilot, and the start forms explain and open the summaries the confirm box needs. Checks: typecheck; new tests in `tests/src/autopilot.test.ts` (refusal kind, legacy stop, Continue refused while open and allowed after) against a throwaway PostgreSQL 16 database. ADR-0137 adds the owner setting "Close unknown plan requests" (part of Hands-off, plan connections only): the autopilot closes such requests as "it ran" and tries the step again, at most 3 times; tests in `tests/src/autopilot-auto-close.test.ts`. The card also lists the main-path steps still ahead ("Planned next", Jordan's request). Full suite on the throwaway database: 1564 tests, 1527 pass, 32 skipped, 5 fail (the known PowerShell-wrapper tests that need Windows). Follow-up: the scout prompt should state its search limit (needs requalification, owner's OK).

## November 22 update — docs for release 0.1.9 (docs only, no migration or ADR)

Brings the top of this file and the user-facing docs up to main `7f75907`: README (install section for testers,
uploads as evidence, Standard view), `docs/CURRENT_STATUS.md`, `docs/CODE_AUDIT_AND_PRODUCT_GUIDE.md`,
`docs/DESKTOP_STUDIO.md` (0.1.9 published, `v0.1.7` deleted, the close-friends signing rule),
`docs/LOCAL_DEVELOPMENT.md` (Library is in Standard) and `docs/TESTER_GUIDE.md` (evidence from uploads, Library,
folded explanations). Check: `prettier --check docs README.md` passes. No code changed, so no tests were run.

## November 22 update — tester installer includes PostgreSQL (ADR-0135, no migration)

Branch `claude/project-thread-5odrri`. `build-studio.mjs --postgres <folder>` puts PostgreSQL 18 (bin, lib, share only) into the installer; the setup window preselects "Included with Creator Agent" on a new computer and copies it into `<studio home>\runtime\postgresql-<version>`, so the database never runs from the install folder. Existing installs keep their saved folder. New `docs/TESTER_GUIDE.md` for testers (install, first launch, feedback, update, uninstall). Checks run in the cloud: `cargo test` (new `postgres::tests` pass; the 2 known Linux-only `home::tests` path failures are unchanged from main), `cargo fmt`, `cargo clippy` (only the 3 existing Linux dead-code warnings), Prettier, and `build-studio.mjs --postgres` against a stand-in folder. Not yet done: a Windows tester build with `C:\pgsql18\pgsql` and an install on a clean Windows account (needs Jordan's PC and typed OK); the release itself should wait for the open cleanup PRs (Standard mode, uploads as evidence, drop upload, claim links) and ship as 0.1.9 or higher after `v0.1.7` is deleted.

**Tester build 0.1.9 (November 22, after #252 merged).** Built on Jordan's PC from `9940601` (the merged PR head; worktree `C:\dev\creator_agent_build019b`): `Creator-Agent_0.1.9_x64-setup.exe`, 54,441,074 bytes, SHA-256 `ADFFEFFFE1BA5C71556FFAC6AC3FFAE38AA4D4C9F99A79AF91FBCDC5911C1463`, PostgreSQL 18.6 with the Visual C++ runtime from the Visual Studio 14.51 redistributable folder and the licence notices; the bundled database passed a temporary-folder start and query on the PC. Clean-machine check: Jordan installed it in Windows Sandbox (no Visual C++ runtime) on November 22 and reported "everything seemed to work fine!" (his words; which steps he walked is not recorded, and no logs or screenshots are committed). Not yet done: deleting `v0.1.7` and publishing 0.1.9 or sending it directly (Jordan's choice); unsigned builds go only to close friends.

## November 22 update — Standard view simplified (no migration or ADR)

Jordan's request (decision log, November 22): about 45 page and section explanations fold to one line in Standard (`Explain`), the autopilot and automation summaries fold under their titles (`PointList`), and seven long sections fold closed in Standard (`SectionFold`); Library is listed in Standard. Measured on a throwaway studio, Standard's long running text fell from 3,993 to 669 words across all tabs (all visible words 12,736 → 8,621), the Autopilot page from 4,180 to 1,536 px tall and Settings from 4,219 to 1,548 px (`tracking/evidence/standard-simplify/`). Advanced is unchanged. Checks in the cloud: typecheck, format, `pnpm test:db` (only the 5 known PowerShell-wrapper failures), and a Playwright check that jump links and `?id=team-profile` open their folds and that the Autopilot page has no horizontal overflow at 390 px. Review 1 (3 Medium, 4 Low, 4 nits) fixed: confirmed limits and safety notices stay in view, the confirm box waits for both summaries to be opened, closed sections show their current state.

## November 22 update — uploaded documents as claim evidence (ADR-0134, migration 80)

What now works: an editor can turn the current version of an uploaded text file (text, Markdown, CSV, JSON, code) into a source with **Use as evidence** on Sources › Files or the new "Or use an uploaded document" row on Sources and claims, then cite its passages in claims with the existing Cite form; the server checks each quote against the file's text, and the claim's evidence status, freshness and retraction work as for fetched pages. A newer file version used as evidence makes a new source version, so earlier citations show "changed" until re-assessed. Uploads need no run. Autopilot claim linking on public data and source rechecks skip uploaded documents. Checks (cloud, PostgreSQL 16): typecheck and prettier pass; new `tests/src/file-evidence.test.ts` (5 tests: source, passages and cited quote end to end, re-use and new version, refusals for no-text, blank, deleted, other-workspace and viewer requests and the upload check constraint, long-document cap, exact passage splitting and speed on 2 MB, recheck skips uploads); `autopilot.test.ts` ADR-0100 test now proves an upload-backed claim is not linked on public data (it fails with the fix reverted). Browser walk on a throwaway database (ports 5183/4330/4340): upload, Use as evidence, open on Sources and claims, cite with a quote, claim shows "supported". Full suite 1,548 tests: 1,511 pass, 32 skipped, 5 failed (the known PowerShell-wrapper tests, no pwsh). Not checked on the dev studio or installed app (they need schema 80). Next free: migration 81, ADR-0135. Review 1 (0 High, 3 Medium, 4 Low, 2 nits) is fixed: linear passage splitting, citations flagged when the file gets a newer version or is deleted, a purge warning when the file is evidence, emoji-safe cuts, clearer model wording, every file page in the picker, and a version-named button (ADR-0134 amendment). After the fixes: 1,553 tests, 1,516 pass, 32 skipped, 5 failed (the PowerShell-wrapper tests); `file-evidence.test.ts` now has 6 tests, including timing bounds on long whitespace runs, an emoji cut, and newer-version, delete and purge flags. Re-review (one Low, one nit) is fixed: a file reverted to earlier text and used again counts as current, and unchanged uploads never age past the freshness window; `file-evidence.test.ts` now has 7 tests (the new one fails with the ordering fix reverted). Full suite after: 1,554 tests, 1,517 pass, 32 skipped, 5 failed (the PowerShell-wrapper tests).

## November 22 update — claim tags link to their claim (no migration or ADR)

Wherever a discovery, exploration or assessment cites a claim by its packet tag ("C1", "C2" …), the tag now links to
the claim under Sources and shows its statement and evidence status on hover or keyboard focus (Escape closes it;
the preview is the link's accessible description). Covered: Runs › discovery result reasons and skeptic findings;
Explore cards, summary and directions; Decide's "Why these ratings" (rationales, confidence, gates, uncertainty, and
the "Cites:" claim names); and the "what was sent" packet lists. Tags come from the workflow's own frozen packet
(read once per workflow, only when the text has a tag); a tag the packet does not hold stays plain text. Not covered:
the copies of discovery text inside saved alternatives (Library, Decide), which do not record their packet.
Code `apps/web/src/claim-refs.ts`, `claim-ref.tsx`, `claim-ref.css`; test `tests/src/claim-refs.test.ts`. Checks
(cloud, PostgreSQL 16, no CI): typecheck and format pass; `pnpm test:db` 1547 tests, 1510 pass, 32 skip, 5 fail (the
known no-`pwsh` wrapper tests); a Playwright walk on a seeded discovery workspace (ports 5183/4330/4340, throwaway
database) showed the C2 preview and opened the claim, and caught a regex `lastIndex` bug that the test now covers.
Review 1 (2 Low, 3 nits) fixed: a `draft-C3` tag (any case, any dash) stays plain text, both ends of a
`C1-C3` range link, the preview's status ("as this run read it") is part of the screen-reader description, and a
redundant key is gone; tests cover drafts, ranges and the described status.

## November 19 update — thesis AI-only run frozen before any run (ADR-0133, no migration)

Six new held-out build tasks (`config/recipe-benchmarks/ai-run-*-v1`, 3 small and 3 larger) and the frozen protocol [`docs/thesis/AI_ONLY_RUN_PROTOCOL.md`](../docs/thesis/AI_ONLY_RUN_PROTOCOL.md), held by `config/thesis-ai-run/PROTOCOL.json` (anchor `193f1262…83fc`) and checked by `node scripts/ai-run-analysis.mjs verify`. Each task runs once through Qualify building on the dev studio's ChatGPT plan connection with `gpt-6-astra`, $0 metered, by November 27; the result is reported as the AI arm alone. Plan credits and extra usage must be confirmed off before the first task (worst case 168 plan requests, $0). Checks run in the cloud: `tests/src/ai-run-tasks.test.ts` (11 tests, all pass), the one-attempt harness test in `recipe-qualification.test.ts` on a throwaway PostgreSQL 16, and the existing suite (see the PR). Review 1's 3 Medium, 7 Low and 4 nits are fixed before any run (ADR-0133 amendment). **Not run live**: needs Jordan's typed OK on his PC.

## November 19 update — thesis draft 2 (docs only, no migration or ADR)

What now works: `docs/thesis/` draft 2 describes main `b9270db` under Jordan's November 19 thesis scope (recorded in `tracking/DECISIONS.md`): an engineering thesis on executed evidence, one small frozen AI-only run reported on its own (Section 6 and evidence ID E19 are a marked placeholder, with no results), and the three-arm study as future work. The draft covers engineering questions EQ1–EQ4, the system as built, the live qualifications (including `p14-xl-v1` 3/3), six live autopilots, the GitHub token and App trials, the F4 update trial, and the failures. The evidence register adds E10–E19. The four live autopilot run reports are copied with hashes into `tracking/evidence/thesis-draft-2-2026-11-19/`. The `p14-xl-v1` evidence was already committed (`1c73302`); the status lines that said it was only on the PC are corrected.

Checked in the cloud container: every relative link in `docs/thesis/` resolves; `prettier --check docs` passes. Full `pnpm test:db` on main `b9270db` (PostgreSQL 16 throwaway server): 1,527 tests, 1,490 pass, 32 skipped, only the 5 known PowerShell-wrapper failures (441, 459, 889, 893, 988); log in the evidence folder.

Review 1 (2 High, 4 Medium, 8 Low, 8 nits; `/mnt/project-files/reviews/PR248_THESIS_DRAFT2_REVIEW_1_2026-11-19.md`) fixed: the draft now reports the routine-approval defect of the first autopilot runs, ADR-0115 and the relaxed answer form `p14-xl-v1` was graded under, the live repairs of packet A4, `p14-xl-v1`'s raised caps and 6 benchmark requests, the studio-side causes of the ledger v2/v3 failures, the autopilot stops that came from defects, where each typed approval is recorded, the manual reinstalls after the failed rollbacks, and the nits. The 5 backup tests skipped for an unset `CREATOR_PG_BIN` were rerun with it set: `studio-service.test.js` 15/15.

Not done: the AI-only run (designed separately; its live run needs Jordan's typed OK); the P13 autopilot primary records on Jordan's PC (E13, Needed); related work, formatting, committee review and the defense rehearsal.

## November 19 update — audit 2026-11-19 fixes (no migration or ADR)

Fixes every finding of `/mnt/project-files/audits/2026-11-19-codebase-audit.md` (audit of main `2edd06f`) on
branch `claude/project-thread-sy2kkg`, one PR.

- **H-1 (push paths).** `studioGit` keeps stdout and stderr apart (`stdout` is never cut; it is refused past 8 MiB),
  and `changedPaths` reads stdout only, with `--no-renames` so a workflow moved out of `.github/` still lists its old
  path. A list over 20,000 paths is refused (`EVIDENCE_MISMATCH`) instead of cut; the message says to push fewer changes, or to push a large repository's first commit outside the studio.
  The push result reads the porcelain status line for a local rejection (N-2).
- **M-1 (update offered again).** `update::load_available` works out `newer` against the running version in the
  status window, Download and Install; a confirmed update also deletes `updates/available.json`.
- **M-2 (uninstaller).** The "Delete the application data" box and its `RmDir /r` of the studio home are removed
  (owner decision, `tracking/DECISIONS.md`); the template test pins it.
- **Lows.** L-1 docs drift was already fixed by #247. L-2: classic `ghp_`/`gho_` update tokens are refused. L-3:
  backup dumps are hashed as a stream (`sha256File`) when made, checked (both formats) and restored. L-4: a failed
  restore into an existing folder that held no files removes what it copied there. L-5: the GitHub App setup poll
  uses `usePoll`/`useOnShow`.
- **Nits.** N-1 migration comments (71, 75 and 77 permanently unused; 76 stays reserved for F11). N-3: a rollback's
  `<install>.failed-update-<hex>` folder is named in the history and removed by the next confirmed update. N-4: the
  installer's hash is checked inside the update lock. N-5: the Rust version test pins `Cargo.toml` to
  `tauri.conf.json` instead of 0.1.0. N-6: no change; pdf.js 6.5.438 has no `isEvalSupported` option and no eval
  path (comment added). N-7: `scripts/README.md` separates live tools from finished packets; files are not moved
  because frozen configs and packets name them by path. N-8: `icons/icon.png` (64 px, from `icon.ico`) is
  committed so `cargo test` compiles on a fresh checkout; `brand-derived-assets.ps1` does not make it, so redo it by
  hand from `icon.ico` when the icon changes.
- **Review of #250 (3 nits).** A classic token saved before the save-time check is refused by Check and Download
  with its own message. A failed restore into an existing folder keeps the empty folders the person had made there.
  The too-many-paths message no longer only says to split the push.

Checks (cloud, Linux): see the PR. Not checked: a Windows build of the installer (the NSIS change and the uninstaller
page are unbuilt), Windows `cargo test`, and the updater on the PC. Next free numbers unchanged: migration 80,
ADR-0133.

## November 17 update — sample seed commands take a workspace name (no migration or ADR)

What now works: `pnpm cli seed-discovery [workspace-name]` and `pnpm cli seed-selection [workspace-name]` create their synthetic fixture workspace under the given name; without one they keep the old names. The name is one argument: extra unquoted words (`seed-selection Demo workspace`) are refused before anything is created, with a hint to quote the name. CLI only: no API, web or database change. Used to build the "Demo" workspace for Jordan's 2026-11-17 meeting in a separate demo studio on his PC (throwaway database `creator_demo`, ports 5193/4350/4360, worktree `C:\dev\creator_agent_demo`); real studios untouched. `docs/LOCAL_DEVELOPMENT.md` mentions the name argument.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; `tests/src/studio-builds.test.ts` now seeds `"Demo workspace"` by name (name and fixture mode asserted) after checking that two unquoted words are refused and create no workspace (1/1). Full `pnpm test:db` after review 1's fixes: 1526 tests, 1489 pass, 32 skipped, only the 5 known PowerShell-wrapper failures (441, 459, 888, 892, 987). `seed-selection Demo` also ran against the throwaway demo database on Jordan's PC. GitHub Actions is refused for billing, so CI shows red without logs.

## November 17 update — P32 live trial results and failed-operation detail (ADR-0132 amendment, no migration)

Live trial with Jordan's typed OK (16:26–16:45 UTC, separate worktree of main 1300b36, throwaway database, $0): the manifest was accepted and the app created; installed on one selected repository and noticed without a reload; the connection verified; branch creation and an issue succeeded through the app token. Push and pull request were not tested (no product in the throwaway database). Repository creation got a 403 that the studio classified as a rate limit, so it is not settled. Fix: failed and unknown operations keep GitHub's answer (`result.github_answer`: status, step, message, rate-limit and permission headers), the Operations list shows it, and the personal-account wording is only for a real permission refusal. Checked: typecheck, format, GitHub tests 25/25 (after review 1). Results in [LIVE_CONNECTION_CHECKS.md](../docs/LIVE_CONNECTION_CHECKS.md) and ADR-0132.

## November 17 update — P32: create and install the GitHub App from the studio (ADR-0132, migration 79)

What now works (against a stand-in for GitHub; not yet tried on github.com): on Models and connections › GitHub of a real workspace, "Connect with GitHub (recommended)" replaces the hand-made token. Create the GitHub App opens GitHub in the browser with a private app already described (repository creation, contents, issues and pull requests; read access to checks and statuses; no webhook, no workflows). The owner names it and presses Create on GitHub; Creator Agent exchanges GitHub's one-time code, keeps the app key protected on this computer (DPAPI on Windows, never in the database), and sends the browser on to install the app on the repositories the owner picks. The studio then finds the installation with the app's own key (or on Check installation), and the last step asks only the connection's name, limits, required checks and included repositories. The result is an ordinary live connection that still needs Verify, grants and admission; the app can read check runs, which P22's token could not. Stop this setup deletes the key. The hand-made token and environment-key connections still work under "Add a connection by hand".

Checked in the cloud container on throwaway PostgreSQL 16 databases: `pnpm typecheck` and `pnpm format:check` pass; new `tests/src/github-app-setup.test.ts` 4/4 (the whole create → install → connect → Verify path through the loopback pages and a loopback GitHub that checks the app JWT's signature; wrong state refused; installation on another account ignored; key only in the vault, never in the database or journal; finished setups unchangeable; refusals for live off, no vault, fixture workspace, editor, hand-made `app_vault`; a refused code fails with no key; a new start expires the waiting one; abandon deletes the key) and a P32 API route test in `github-api.test.ts`. Studio walk 6/6 with screenshots ([evidence](evidence/github-app-setup/README.md)). Full `pnpm test:db`: 1503 tests, 1469 pass, 29 skipped, only the 5 known PowerShell-wrapper failures (438, 456, 869, 873, 968).

Review 1 (2 Medium, 5 Low, 5 nits) fixed: a second `created` callback waits for the first exchange and `failGitHubAppSetup` only moves a waiting setup (M-1); a 403 on `repo_create` through an app connection on a personal account gets a plain message, and the live trial plan in `docs/LIVE_CONNECTION_CHECKS.md` checks the manifest and `repo_create` first (M-2, L-5); the page names Administration plainly (L-1); the install link uses the app's own GitHub address and a missing `state` on the install callback gets a neutral page (L-2); the page polls during install (L-3); revoking an app connection deletes its key (L-4); nits N-1–N-5. `github-app-setup.test.ts` 5/5, walk 7/7, full `pnpm test:db` 1504 tests, 1470 pass, 29 skipped, only the 5 known PowerShell-wrapper failures.

Review 2 (1 Low, 2 nits) fixed: the refused-creation advice and the trial order match what the studio can do (test repository made on GitHub first and listed when connecting; repository creation a separate check) (L-1); a key file that can't be deleted no longer fails a committed revoke (`key_forget_failed`) (N-1); stray visits to the install-return page ask GitHub only while waiting for the install, at most every 5 seconds (N-2). PR marked ready; the reviewer needs no further review.

Not done: no live GitHub call (needs Jordan's typed OK and a new private test repository, as in P22). The installed app never turns live GitHub on (`CREATOR_GITHUB=live` is not in its environment), so for now the setup runs on the dev studio; turning it on in the installed app is a separate owner decision. Webhooks and the Workflows permission are not requested.

## November 17 update — F4: in-app updates (ADR-0128, migration 77 unused)

Live trial part 1 on Jordan's PC (`tracking/evidence/f4-live-trial-2026-11-17/`): a real private release was found, downloaded and hash-checked; the broken 0.1.1 failed in the rehearsal and the real database was never changed; but putting the earlier files back failed once ("in use"), so 0.1.0 ran from its saved copy (`rollback_failed`). Fixed after the trial: the rollback retries for up to 3 minutes, Install refuses from the saved copy, and nothing at or below a rolled-back version is offered. Checks: `cargo test` 46 pass (new: files busy then free; never free gives up after the retry time; the saved copy is recognised), the 2 known `home.rs` failures; Windows-target clippy clean on the update files. Still to run: the rollback again with the fixed build, and the restart during a trial. Review 1 of PR #243 fixed: the failed program is renamed before the retries so the Start menu cannot start it, a studio started anyway ends the retries at once, a failed copy leaves no extra folder, and the history records how long the restore took. Live trial part 2 (November 18–19): the rollback still failed, after 180 s of retries, because the helper and PostgreSQL's `pg_ctl` wrapper had the install folder as their working folder (inherited from the Start menu launch); fixed by moving every launch's working folder to the studio folder. The installer's "Already Installed" page now defaults to "Do not uninstall" (owner decision; copy of Tauri's NSIS template). Not yet verified on Windows: the fixed rollback and the restart-during-update step (next trial versions 0.1.6+). Rerun 2 (November 19) PASSED on Jordan's PC: rollback of a broken 0.1.7 on the first attempt, and a forced restart during the 0.1.8 update ended `update_confirmed`; the installer page showed "Do not uninstall" preselected. Installed app is trial build 0.1.8; the next real release must be 0.1.9+.

What now works (in code; nothing live, not yet seen on Windows): the installed app's status window has an Updates section. With a private release repository and a read-only GitHub token saved (DPAPI), Check for updates reads the latest release and its `creator-agent-update.json`; Download keeps the installer only when its size and SHA-256 match the manifest (and GitHub's own digest when given); Back up and install saves a verified backup, keeps a hash-checked copy of the running version, quits, and that copy installs silently, starts the new version and waits up to 30 minutes for it to report that it runs. Otherwise it puts the earlier version back and, if the database was already upgraded, restores the backup into a new database and switches to it (the upgraded one is kept). Every installed-app database upgrade (with or without an update) is now rehearsed on a throwaway copy first and refused, unchanged, if the copy fails. Every step is recorded in `updates/history.jsonl`. `apps/desktop/update-manifest.mjs` writes the release manifest.

Checked in the cloud container on throwaway PostgreSQL 16 databases: `pnpm typecheck` and `pnpm format:check` pass; `tests/src/studio-service.test.ts` (rehearsal in the upgrade, a failed rehearsal leaves the database unchanged and drops the copy, backup then restore for a rollback) and new `tests/src/desktop-update-manifest.test.ts`; full `pnpm test:db` (see the PR for the count; the 5 known PowerShell-wrapper failures are expected here); `cargo test` for the desktop crate on Linux: 36 pass, the 2 known Windows-path failures in `home.rs` (unchanged by this work); `cargo check --target x86_64-pc-windows-msvc --tests` passes.

Not done: a real release, download and install on Windows (needs a private release repository, a token and Jordan's typed OK), `cargo test` on Windows, signing (by decision, before outside testers).

Review 1 (`/mnt/project-files/reviews/PR239_F4_UPDATES_REVIEW_1_2026-11-17.md`: 1 High, 1 Medium, 9 Low, 8 nits) fixed, see the ADR-0128 amendment: installer names without spaces so they match what GitHub lists (H-1); a trial nobody watches after a restart is confirmed by the new version when it runs, or handed back to the saved copy (`--resume-rollback`) when it does not (M-1); every refusal ends with a version running and a history line (L-1, L-2, L-6); rehearsal copies that cannot be dropped are reported and leftovers are dropped on rollback (L-3, new service command `drop-rehearsals`); versions at or below a rolled-back one, and releases with an older database layout, are refused (L-4, N-4); `studio.json` is put back (L-5); one shared database opener (L-7); CREATEDB documented (L-8); new tests (L-9) and the nits. Checks after the fixes: typecheck and format pass; `studio-service.test.ts` and `desktop-update-manifest.test.ts` 18/18 with pg_dump 16 (new: rehearsal refuses fewer rows and a broken audit chain; `drop-rehearsals` drops only leftover copies; restore into a database that does not exist yet; names GitHub would rename and a bundle staged after the installer are refused); `cargo test` 43 pass, the same 2 known `home.rs` failures; Windows-target `cargo check --tests` passes. Full `pnpm test:db`: 1505 tests, 1473 pass, 27 skipped, only the 5 known PowerShell-wrapper failures.

Review 2 (`PR239_F4_UPDATES_REVIEW_2_2026-11-17.md`: 2 Low, 3 nits) fixed: leftover rehearsal copies are dropped before the restore renames the database (L-A); only the first process to claim `updates/rollback-<id>.lock` rolls an update back (L-B); a failed installer no longer blocks its version (N-A); a confirmed update removes its own files and the rest is listed under Not covered, with a restart during the rollback (N-B, N-C). Checks: `cargo test` 44 pass (new: only one process rolls back; copies dropped before the restore; nothing blocked after a failed installer), the same 2 known `home.rs` failures; Windows-target clippy on the update files and `cargo fmt --check` clean.

## November 17 update — F11 first slice: local Ollama adapter, design only (ADR-0127, no migration)

What now works: `@creator/broker` has an Ollama adapter for a model running on this computer. It reaches only a loopback address (`127.0.0.1` or `[::1]`), reads the server version and installed-model list, checks a model pinned by name and digest before every call (refusing a missing, replaced or Ollama-cloud model before anything is sent), and sends one non-streamed chat with the output cap, JSON format when asked and no tools. Answers map to the broker's existing completed/refused/unknown outcomes with token counts as reported. `config/local-models.json` holds the address, timeout and context size and pins no model. Not wired into any route: a local workflow is still refused, nothing is offered to a role, nothing was downloaded and no real Ollama was contacted.

Checked in the cloud container: `pnpm typecheck` and `pnpm format:check` pass; new `tests/src/ollama.test.ts` 13/13 against fake loopback servers (address rules, shipped config, cloud and duplicate pins refused, inventory kept as reported, the six pin-check outcomes including a closed port, request body for JSON and text, refused-before-chat for replaced/removed/remote models, unsupported actions never contact the server, 4xx/5xx/non-JSON/oversize/wrong-model/incomplete/inconsistent-count answers, redirects not followed, timeout and cancel, and that only the three allowed paths were requested). Full `pnpm test:db` (PostgreSQL 16): 1504 tests, 1470 pass, 29 skipped, only the 5 known PowerShell-wrapper failures (438, 456, 870, 874, 969; no `pwsh` in the container); `pnpm test:dev-safety` run separately: 22 tests, 19 pass, 0 fail.

Review 1 (`/mnt/project-files/reviews/PR237_OLLAMA_SLICE_REVIEW_2026-11-17.md`: 0 High, 0 Medium, 3 Low, 3 nits) fixed: an unreachable server during the pin check is a refusal, not unknown, and every not-ready refusal starts with its status; a cached count above the prompt count keeps the answer (the count reading is recorded as an assumption to verify); requests send `think: false`; names may have capitals; the broad cloud-name rule is documented and tested. Checks after the fixes: typecheck and format pass, `tests/src/ollama.test.ts` 14/14. Full `pnpm test:db` at 256d92c (run by the reviewer, PostgreSQL 16): 1505 tests, 1471 pass, 29 skipped, only the 5 known PowerShell-wrapper failures. Re-review: clean apart from this wording nit.

Not done: hardware check, model download, a local route in Models and connections, per-role qualification. Each device step needs Jordan's typed OK.

## November 17 update — N3: Windows notifications from the installed app (ADR-0131, no migration)

What now works (in code; not yet seen on Windows): while the installed app is minimised or in the tray and you are signed in on that computer, an alert that would interrupt you appears as one Windows notification (title and one short line, or only "Creator Agent needs you" with Hide details on Windows). Clicking it opens the studio window at the place to act and marks it read. While the window is visible the in-app toast shows it instead; the app steps in only if the page has not shown a new alert within 90 seconds. Never both, never twice. On each start, one summary ("Missed alerts: 3 items still need you") names what nobody showed and still needs you, after re-checking access, mutes and whether each item is still open. Settings › Notifications now says whether Windows notifications are on, turned off in Windows, or need the installed app.

Checked in the cloud container on throwaway PostgreSQL 16 databases: `pnpm typecheck` and `pnpm format:check` pass; new `tests/src/notification-native.test.ts` 5/5 (native list has interrupting rows only with their age and hide-details; one claim wins; past ten minutes nothing; the start-up summary names only what still needs you, once, already claimed for Windows; it re-checks access, mutes and quiet hours, and the urgent override; the routes need the session and CSRF; Settings status on, off in Windows, not running) with the N1/N2 notification tests. Full `pnpm test:db`: 1496 tests, 1462 pass, 29 skipped, only the 5 known PowerShell-wrapper failures (438, 456, 862, 866, 961). The Rust code is compile-checked, clippy-clean and `cargo fmt`-clean for `x86_64-pc-windows-msvc` in the container (`cargo check --tests`); its unit tests can only run on Windows.

Review 1 (`/mnt/project-files/reviews/PR236_N3_WINDOWS_NOTIFICATIONS_REVIEW_2026-11-17.md`: 1 Medium, 3 Low, 6 nits) fixed: the start-up summary follows Hide details (M-1), covers rows still pending from before the start (L-1) and is worded neutrally (L-2); a failed claim is retried, only a win or a conflict settles it (L-3); and the six nits (Windows-only module, one HTTP client and clicks off the callback thread, every toast clickable, live region on the status only, "unavailable" status, reload restarts the shown clock). Checks after the fixes: typecheck and format pass; notification tests 33/33 (new: summary with Hide details and a row pending from before the start); Windows-target `cargo clippy --tests -D warnings` and `cargo fmt --check` clean. Full `pnpm test:db`: 1497 tests, 1463 pass, 29 skipped, only the 5 known PowerShell-wrapper failures (438, 456, 863, 867, 962).

Re-review (1 Low) fixed: the start-up summary takes only alerts from before the app started (the app sends its uptime), so a summary sent after a late sign-in never swallows a new alert (L-4). Checks: typecheck, format, notification tests 34/34 (new: one alert before launch, one after), Windows-target clippy clean; full `pnpm test:db` 1498 tests, 1464 pass, 29 skipped, only the 5 known PowerShell-wrapper failures.

Not done: check 13 on Jordan's PC (needs a build installed and launched by Jordan), `cargo test` on Windows, and a toast click after the app has quit (it does not open the link).

## November 17 update — study effort timer: human-only, finish and analysis (ADR-0129, migration 78)

What now works: on the Study page the assigned participant's time is timed on human-only attempts as well as assisted ones, from opening the attempt to the finish. Each saved intervention or entry ends a step and starts the next; Submit saved work or Stop attempt ends the last step, so the finish is measured too. The readout sits at the top of the attempt panel. The autonomous condition is not timed. The export's `measured_effort` adds totals, a split by what ended each step, `finish_timed` and `complete`; the analysis's human effort table now reads the measured times beside the reported ones (reported figures unchanged, nothing imputed).

Checked in the cloud container on throwaway PostgreSQL 16 databases: `pnpm typecheck` and `pnpm format:check` pass; `tests/src/study-effort.test.ts` 6/6 (new: human-only entry and finish steps, owner refused, overrun refuses the finish and saves nothing, legacy intervention step ended only by an intervention, unknown `ended_by` refused by the database, export totals and `complete`) and `tests/src/analysis.test.ts` 10/10 (new: measured columns from exports, older exports without `ended_by`, reported columns unchanged, autonomous arm untimed). Review fixes: a refused save keeps the step unless the refusal is about the timing; re-opening an attempt keeps its step, and returning to one while the page stays open resumes its kept clock (the detour counts as page not in front), while a reload starts a new step; the analysis is `analysis/2` and leaves the autonomous arm's measured columns null. Walk on a throwaway studio (ports 5183/4330/4340, synthetic fixture study, $0): 14 of 14 checks pass after review 2 (`tracking/evidence/study-effort-attempt-steps/`). Full `pnpm test:db` after the review fixes: 1479 tests, 1445 pass, 29 skipped, the 5 known PowerShell-wrapper failures (438, 456, 845, 849, 944).

## November 17 update — N2: bell, toasts, Settings › Notifications, quiet hours (ADR-0130, no migration)

What now works: a bell in the top bar with the unread count and the newest notifications ("needs you" first), each with Open (the exact place to act) and Mark read, plus Mark all read and View all (new tab Monitor › Notifications, filtered by kind, workspace and unread). While a studio window is visible, a new alert appears once as a small toast in its corner, after that window wins the row's claim; two windows never both show it, and a window that was hidden gets no late toast. Settings › Notifications (new tab): Send test, Interrupt / Inbox only per kind (per event in Advanced), quiet hours with an urgent override, muted workspaces, and "Hide details on Windows" stored for N3. Quiet hours hold interruptions; when they end, one summary names only what still needs you (a continued run, an answered approval or decided claims are left out, and a person who lost access gets nothing). The Autopilot page says where stop alerts are set.

Checked in the cloud container on throwaway PostgreSQL 16 databases: `pnpm typecheck` and `pnpm format:check` pass; new `tests/src/notification-delivery-rules.test.ts` (4: quiet hours across midnight and time zones, mute beats override, system rows, toast selection, Settings group rules, routes) and `tests/src/notification-quiet.test.ts` (3: held rows, digest re-checks and once only, withdrawal of held rows on lost access, urgent override and mutes, Send test) pass with the N1 suite (18/18). Browser walk `tracking/evidence/notification-toasts/` (review ports, fixture only, $0): 19/19, including an autopilot stopping while the page is open giving one toast whose Open lands on its card, two windows giving one toast, and a hidden-then-shown window giving none. Full `pnpm test:db`: 1483 tests, 1449 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures (no `pwsh` in the container). That run started before two CSS-only layout fixes from the walk (Settings selects, the bell panel at phone width), which the walk then re-checked.

Review 1 (`/mnt/project-files/reviews/PR235_N2_TOASTS_REVIEW_2026-11-17.md`: 1 Medium, 5 Low, 6 nits) fixed: the digest follows mutes and "Inbox only" choices made after a hold (M-1), never holds toast-only rows and says "need you" only of rows that do (L-1), and drops refused runs that got going again (L-2); Standard Settings names Build ready as toast only (L-3); the toast cutoff is when the window became visible, on the server's clock (L-4); the pending list is the newest 50 (L-5); and the six nits. New tests: 3 more DB tests (21/21 with N1) and 1 more rules test (5/5); the walk now has 21 checks (Escape focus, the Builds wording), all passing. Full `pnpm test:db` after the fixes: 1487 tests, 1453 pass, 29 skipped, only the 5 known PowerShell-wrapper failures.

Review 2 (2 nits) fixed: the bell's pending poll uses the shared `api()` helper (new `onHeaders` option), so refusals keep their error code; a new DB test covers an expired sign-in held in quiet hours and renewed before the summary (left out). Checks: typecheck and format pass, notification tests 27/27, walk 21/21, full `pnpm test:db` 1488 tests, 1454 pass, 29 skipped, only the 5 known PowerShell-wrapper failures.

Not done: N3 Windows notifications (native poll, 90 s fallback, catch-up summary, hide details), so the Windows line in Settings says "not available yet". No device or installed-app walk.

## November 16 update — F12 term help (no migration or ADR)

What now works: in the Standard view, eleven of the studio's own words (claim, passage, gate, humility review, freeze, acceptance check, held-out case, qualification, routine approval, reserved/in flight, unknown outcome) have a dashed underline where they first appear on a page (dashed so they read apart from a rounded amount's dotted one), with one short definition on hover, keyboard focus or a tap. Each term is a button (Tab reaches it; Enter, Space or a tap pins the definition; Escape, a tap elsewhere or leaving closes it, and the pointer can move onto the definition) and its definition is the button's accessible description, so a screen reader reads it with the term. On a phone the definition stays inside the window. The Advanced view shows plain text. Settings › Studio view says how term help works and lists every word under "Words the studio uses". The glossary is one file (`apps/web/src/terms.ts`), so every page uses the same definition. Also from the UX pass: Settings' Studio view intro and the non-manager spending line are body text like the other Settings sections, not 12 px grey.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; full `pnpm test:db` at 0ea68969 (main with #232 merged): 1465 tests, 1431 pass, 29 skipped, the 5 known PowerShell-wrapper failures (437, 455, 843, 847, 942). Review 1 (`/mnt/project-files/reviews/PR228_REVIEW_2026-11-16.md`, 3 Medium, 6 Low, 7 nits) fixed; browser-checked at 390 px (definition 54–374 px, page width stays 390, a tap elsewhere closes it) and 1440 px (pointer moves onto the definition; Decide shows two terms, in its intro). New `tests/src/term-help.test.ts`: hover, focus, tap, blur and Escape open and close the definition as described (Escape works however it was opened); definitions are short sentences with no internal names; every glossary word is explained on at least one page; a definition near the window edge moves left but not past the gutter; Standard renders a described button and Advanced the plain word.

## November 16 update — F8 source freshness on Decide (ADR-0126, no migration)

What now works: each claim on Decide says when its sources were last checked ("source checked 12 days ago", the oldest of its sources) and carries a pill when a check found a quoted passage changed or a page gone. Each cited passage says when it was checked and whether the quoted passage is still there, the quoted words survived an edit, it changed or went, or the page is gone. "Recheck sources" fetches the problem's cited sources again under the run chosen on Decide, through the source broker: the run's fetch permission and limit and the approved evidence sites apply, no model calls, no spending, at most 12 sources per press, and it stops at the first fetch that needs approval (approvable in place). Claims and support are flagged, never edited; the evidence status rules are unchanged. Migration 75 is unused. Not done: a recheck on the spec freeze step.

Checked in the cloud container on throwaway PostgreSQL 16 databases: `pnpm typecheck` and `pnpm format:check` pass; new `tests/src/source-freshness.test.ts` 5/5 (passage-check order, labels, operation ids, web rules, and an HTTP test on the fixture corpus: corrected report → passage changed for one claim and kept for another, removed brief → page gone, unchanged page → same version; claims and support identical before and after; no usage records; a retried recheck replays; a run without fetch permission files one approval request). Full `pnpm test:db` at 1be78ee: 1380 tests, 1346 pass, 29 skipped, the 5 known PowerShell-wrapper failures. After merging main (#217): typecheck, format and the research, freshness and p14-xl suites pass (22/22). Screenshots: `tracking/evidence/f8-source-freshness/`. Review 1 fixes: a cited page that now redirects to another page is reported moved and flagged (it was misreported as changed and never marked checked); rejecting the fetch of one page no longer stops every later refetch in that run; a quote that could not be searched for reads "could not be compared" instead of "changed"; the button is now "Refetch sources", says how many of the sources one press fetches, and waits long enough for 12 fetches. Checks after the fixes: see the handoff and PR.

## November 16 update — F9 start a similar project (ADR-0125, no migration)

What now works: Discover › Discover from claims lists past discoveries ("Start from a past project"); "Use its setup" fills the brief, response types and reasons, revision rounds, data class, oversight, plan connection and model, and the exploration's website lists (Explore for me and Search the web). Claims, evidence roles, approvals, decisions, grants and budgets are never copied, and a notice says what was not copied as it was and why. Nothing is saved until Start, which makes a new brief and run.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck`, `pnpm format:check`; new `tests/src/past-projects.test.ts` (store: setup only, newest first, exploration websites, one entry per brief, no claim/budget/price-list ids, redacted brief skipped, non-member refused) and `tests/src/web-past-project.test.ts` (form mapping and fallbacks); `workflow-api.test.ts` checks the route. Walk on a throwaway studio (dev-double, ports 5183/4330/4340, `seed-discovery`) at 1440 and 390 px: picker and notice render, fold summaries say "the past project", no axe serious/critical, no sideways scroll, no console errors (`tracking/evidence/f9-past-project/`). Full `pnpm test:db`: see the PR.

Review 1 fixes (M-1, L-1 to L-4, five nits) are in; on a throwaway database with 300,000 extra audit events the batched exploration lookup takes 24 ms in one scan, where the old per-run lookup took about 33 ms per past discovery (100 ms for 3).

Not done: no live run or device walk; the walk's past projects came from fixture discoveries without an exploration, so the website hand-off is covered by tests only.

## November 16 update — N1: notifications inbox records, producers and claim (ADR-0116, migration 70)

What now works (server only; the bell, toasts and Settings come with N2): runs that stop for a person, on a limit or on a failed step, proposals, cancels by someone else, approvals waiting, web claims held, qualifications (passed, failed alone, a queue's one summary), finished workflows, builds ready, spend at 50/80/95/100% of the ceiling, refused paid dispatches, connections refused for a usage limit or an expired sign-in, and background jobs failing for ten minutes each make one notification for the right person, with a link to the place to act. Replays and repeated hooks change nothing; a repeat of the same subject counts without interrupting again; a run stopped again is a new row. Spend rows go only to the studio spending manager; another person's refused run tells them only that it waits. The signed-in person can list, page and filter their own rows, see the bell's unread count, mark read, dismiss, read all, save versioned preferences (event modes and muted workspaces apply now), and claim an interruption: exactly one caller wins. Access is re-checked at every read, and a person who lost access has their rows withdrawn. A maintenance job expires stale interruptions and applies retention.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db`: 1449 tests, 1415 pass, 29 skipped, the 5 known PowerShell-wrapper failures (the cancel-recipient fix after it was rechecked with the notification tests, 12/12). New `tests/src/notifications.test.ts` (12 tests: plan checks 1–11 and 12a, prefs and paging, expiry and retention, discoveries, maintenance); `qualification-queue.test.ts` gains checks 12b and 12c on real queue runs.

Review 1 (`/mnt/project-files/reviews/PR232_REVIEW_2026-11-16.md`: 2 Medium, 4 Low, 5 nits) fixed. `deliver` locks its outbox row before projecting, the same order as a drain, so the replay race no longer deadlocks (M-2; the race test passed 5 runs in a row). The owner who paused a run is not alerted by its stop; another owner still is (M-1). A late drain describes the stop the event recorded and sends nothing for a run continued since (L-1). A newer stop or approval request of the same subject withdraws the person's older unshown pop-up (L-2). A stopped queue's summary says how many were not started, and a queue that stopped with nothing failed gets an inbox row (L-3). A malformed event's notifications are rolled back under a savepoint and skipped without stalling the outbox (L-4). Final study holds check the spend thresholds too (N-1); a recipe qualification the owner stopped is tested to send nothing (N-2); the ADR records the UTC day, the Settings link of `spend.refused` and retention re-arming a spend key (N-3 to N-5). After the fixes: typecheck and format check pass, the notification tests pass (15 of 15, three runs), and full `pnpm test:db` gives 1452 tests, 1418 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures.

Re-review (at `ba91151c`): clean apart from two nits, both fixed. A queue the studio stops before any task starts is tested to give one inbox row, "Qualification queue stopped: 0 of 2 qualified; 2 were not started" (R-1). An event the safety net skips logs one warning line (event id, action, error code) and is counted by `skippedNotificationEvents` (R-2). After the fixes: typecheck and format check pass, the notification and queue tests pass (33 of 33), and full `pnpm test:db` gives 1453 tests, 1419 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures. No further review is needed. Migration 70 still needs a check on a throwaway copy of the dev studio before it is upgraded (Jordan's typed OK).

Not done: N2 (bell, View all, toasts, Settings → Notifications, quiet hours and the digest, Autopilot page deep link; checks 12 and 12d) and N3 (Windows notifications; check 13). Daily-cap refusals reach people only through the autopilot that stopped. Migration 70 has not been run on the dev studio or the installed app.

## November 16 update — F1: backups and restore in Settings (ADR-0123, migration 73)

Settings › Backups (studio owner only): Back up now, the daily backup while the app runs (on, keep 7), a hash Check of any backup, and Restore into a new database and folder, each a recorded background job (one at a time). Same T17 code and manifest as `pnpm backup create`. The installed app's upgrade now takes the full backup (database and product files) first. Checked in the cloud: typecheck, format, new `backups.test.ts` (2 tests against PostgreSQL 16 with pg_dump 16), `web-backups-text.test.ts`, the studio upgrade and adoption tests, and the page in Chromium on a throwaway database (backup, restore, phone width). Not yet: the desktop app on Jordan's PC (needs a build including this), switching the desktop app to a restored copy (F4).

## November 16 update — F2: usage check before an autopilot starts, and continuing by itself after a usage limit (ADR-0124, migration 74)

What now works: on the Autopilot page, a plan-connection autopilot's start form says how many plan requests it needs at least (the same per-step count the start check uses) and up to how many, beside what the connection has left on the new run and today, and warns when it won't fit or the connection refuses requests now; it also says the plan account's own usage limit isn't visible to the studio. A new tick box, off by default, lets the autopilot continue by itself after the plan's usage limit or the daily request cap stops it: it checks again after 1, 2, then every 4 hours (the daily cap whenever it has room), at most 8 times, only inside the run's approvals, call limit and end time, and only when the connection has no other problem. The card says when it checks next, and the owner can turn it off there. Each automatic continue is recorded as the autopilot's, with its count.

Checked in the cloud container on a throwaway PostgreSQL 16 database: see the PR for typecheck, format and `pnpm test:db`. New `tests/src/autopilot-usage.test.ts` (7 tests): request counts per connection and part-way starts; opt-in only on plan routes and in the confirmed summary; wait schedule and the view's states (end time, cancel, other stops, turned off, used up); usage check figures for a new and an existing run, the per-run refusal naming the same count, and a blocked connection; a usage-limit stop that waits, is refused early and to anyone but the autopilot, then rechecks, clears the stale mark only after continuing, and is audited; no continue when turned off, past the end time, on a cancelled run or when sign-in is needed; a daily-cap stop that continues once the cap has room without clearing anything. No live run.

## November 16 update — #220 to #225 combined for one merge (no new code)

Main (after #217) and the six reviewed feature PRs were merged into one branch so they land together: #220 support report (F5, ADR-0118), #221 study effort timer (F13, ADR-0122, migration 72), #222 compare runs (F7, ADR-0120), #223 command palette (F6, ADR-0119), #224 project report (F3, ADR-0117), #225 Monitor › Storage (F10, ADR-0121; migration 71 stays unused). Only conflicts were resolved: tracking docs keep every section; `apps/api/src/index.ts` registers all new routes (study effort, run compare, project report, support report, storage); contracts and domain `index.ts` export both new modules. Highest migration is 72. Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; full `pnpm test:db` 1,425 tests, 1,391 pass, 29 skipped, 5 fail (only the known PowerShell-wrapper tests 422, 440, 811, 815, 910); `pnpm test:dev-safety` 22 tests, 19 pass, 0 fail. GitHub Actions unavailable (billing). No browser walk of the combined build.

## November 15 update — compare two runs side by side (F7; ADR-0120, no migration)

What now works: Autopilot › Compare runs puts two autopilots of a workspace in columns: result, route and models, problem, evidence, options and scores, every stop for a person, the choice and who made it, proposal, builds, requests, money and time, with rows that differ marked. It is labelled "A comparison of two runs, not a study result." and lists cautions when the two are not like for like. Read only, from the records, with the caller's own workspace access (`GET /api/workspaces/:ws/run-comparison?a=&b=`). New files: `packages/contracts/src/run-compare.ts`, `apps/api/src/run-compare.ts`, `apps/web/src/run-compare.tsx`, `run-compare-rules.ts`, `run-compare.css`; a section in `pages.ts`, a view case in `main.tsx` and `next-rules.ts`. Tests: `tests/src/run-compare.test.ts` (cautions, table rows and pair rules, two fixture autopilots compared before and after a Continue that chooses and saves a proposal, refusals for the same id, a bad id, another workspace and a stranger, a viewer's read, and the HTTP route). Not covered: two decisions no autopilot made; no live run.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; full `pnpm test:db` at 4dad0d3: 1368 tests, 1334 pass, 29 skipped, the 5 known PowerShell-wrapper failures. Browser walk `tracking/evidence/run-compare/walk.mjs`: 12/12. Review 1 (8 Lows, 6 nits) fixed (ADR-0120 amendment); after the fixes `run-compare`, `selection`, `selection-domain`, `autopilot`, `web-pages` and `web-next-step` tests: 109/109 pass, and the walk again 12/12.

## November 15 update — the frozen extra-large build benchmark p14-xl-v1 (ADR-0114, no migration)

What now works: `config/recipe-benchmarks/p14-xl-v1` is written and frozen. It is a stock and order simulator CLI, a package of 11 named modules (the reference is 13 Python files, about 600 lines). It has 25 studio cases (11 held out), 37 extended held-out cases (E29 to E37 added after review 1) and a package structure rule. The studio loads it with its own limits: 20 requests, 3 repair rounds, a 2-hour attempt and an input floor of 120,000 characters. Qualify building offers it beside the v5 benchmarks. A pass lifts no label (ADR-0112 is unchanged).

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass. New `tests/src/p14-xl.test.ts` checks the freeze and limits, runs the reference against all 62 cases, checks that each of the 31 known-failure edits is caught by the cases listed for it, and covers the structure bar and that no label is lifted. After review 1, a runner test runs `p14-xl-v1` end to end on the fixture connection: the 120,000 floor, three-part rounds, the 2-hour deadline and the package structure rule. Full `pnpm test:db` after merging main (with #216 and #218) and the re-review fixes: at 1db0b0b (PostgreSQL 16) 1,381 tests, 1,347 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures (422, 440, 808, 812, 902); `pnpm test:dev-safety` 22 tests, 19 pass, 0 fail. GitHub Actions jobs were refused for billing.

Not done: no live run (3 attempts, up to 120 plan requests, needs Jordan's typed OK, an input cap of at least 120,000, and room under the daily and per-run caps). After #216 (ADR-0115) merged, main was merged in and `p14-xl-v1` re-frozen with Jordan's chosen answer form, `invoke_lines_then_json_fence` (stray tool-call lines before the fence are dropped, as on ledger v6). Checks after the merge: see the handoff.

## November 15 update — copy a support report (ADR-0118, F5, no migration)

What now works: Monitor > Workers has a **Support report** section. "Prepare support report" shows the full text in a read-only preview, and "Copy report" copies exactly that text (or selects it for Ctrl+C where the clipboard is blocked). It holds the app version, commit, schema, deployment, OS and Node; readiness checks and maintenance jobs; workflow leases, local jobs, outbox and paired local workers; model connections, GitHub connections and saved API keys (state, reason and failed or unknown requests in the last day, never credentials); and the newest 20 errors or failed steps with ids, workspace and a fixture or real label. The server (`GET /api/support/report`, owner only, read-only) renders and redacts it before sending, so nothing secret reaches the page: tokens, keys, cookies, passwords, URL credentials, emails, personal folders and the machine's account and host names are replaced. No model call; nothing is sent anywhere.

Checked in the cloud container on a throwaway PostgreSQL 16 database:

- `pnpm typecheck` and `pnpm format:check` pass.
- `tests/src/support-report.test.ts` (3 tests) plants tokens, keys, cookies, passwords, emails and user paths in the redactor, in rendered facts and in database rows, and proves none reach the report; it also checks the 20-failure limit, fixture labels, owner-only access and that the route takes no writes.
- Full `pnpm test:db` on beeff94: 1367 tests, 1333 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures.
- Browser walk `tracking/evidence/support-report/walk.mjs`: 8 of 8 checks in both themes (planted secret and path hidden, clipboard equals preview).

Review 1 (3 Medium, 9 Low, 6 nits; `/mnt/project-files/reviews/PR220_SUPPORT_REPORT_REVIEW_2026-11-15.md`) fixed. Every field is now redacted before it is cut short, so a cut key no longer slips under its shape and a private key without its END line no longer swallows the rest of the report (L-5, L-6). The redactor now hides GitHub logins from identity refusals and the studio's own GitHub owner logins (M-1), multi-word and quoted secrets, any authorization header and "password is …" (M-2), Windows profile names with spaces (M-3), home paths after `/`, `[` or `,` (L-1), short secret query names (L-2), URL passwords with `/` (L-3) and percent-encoded emails and paths (L-4). It no longer hides prefixed ids, model ids, branch names, hashes or words like "tokens", "Design" and "assignment" (L-7). Tests: a tester session gets 403 (L-8), and every review probe is planted, along with the readable ones (L-9). On the page, a failed "Prepare again" clears the old report (N-1); a status region that is always present announces "Preparing…" and "Report ready, N items hidden." (N-2); the copy fallback says Cmd+C on a Mac (N-3); labels are flattened and cut so they cannot forge report lines (N-4); the walk runs axe (N-5); ADR-0118 lists what is hidden and what stays readable (N-6). After the fixes: typecheck and format check pass, the support-report tests pass (5 of 5), the walk passes 12 of 12 with no axe violations, and full `pnpm test:db` gives 1369 tests, 1335 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures.

Review 2 (1 Medium, 6 Low, 3 nits) fixed. Escaped JSON inside an error message is unescaped before redaction, so `{\"password\": \"…\"}` is hidden (R2-M1). A number on its own is now hidden after password, pwd, pw, pass, secret, pin, otp and code names, while counts such as `tokens: 3` or `key_count: 5` stay readable (R2-L1). After "password is", any single word of 6 or more letters is hidden unless it is a failure word such as "incorrect" or "required" (R2-L2). Account, user and host names match whole words only, an OS user name also hides the word it starts ("jorda" hides "Jordan"), and "User <login>" is hidden only with its numeric id (R2-L3). Random keys are judged by how often the character class changes and by their vowel share, with GitLab `glpat-` keys added; a seeded test pins the rate (at least 490 of 500 random 24-character keys, 495 of 500 at 32, and all 500 standard base64 keys) while CamelCase names with version numbers stay readable (R2-L4). URL credentials with an empty user name (R2-L5), Windows profile names ending at `:` or other forbidden characters (R2-L6), `/var/home/<name>` (R2-N1) and full-width `＠` (R2-N2) are handled. When the GitHub account names cannot be read, "Not included" says the connections and failures sections were left out for that reason (R2-N3). After the fixes: typecheck and format check pass, the support-report tests pass (7 of 7), and full `pnpm test:db` gives 1371 tests, 1337 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures.

Review 3 (1 Medium, 1 Low, 4 nits) fixed. The random-key rule no longer needs mixed case: a part or run counts as random when it mixes letters and digits (or case) and changes character class often, has few vowels, has five consonants in a row, or has three digit groups, and whole 20-character runs are judged when no part reads as a word (R3-M1, R3-L1). Hugging Face `hf_` and Mailgun `key-` keys are matched by shape. `PostgreSQL16TestServer` and `creator_test_<hex>` stay readable (R3-N1), and so do provider request ids (`req_`, `msg_`, `run_`, `chatcmpl-`, or after "request id") (R3-N2). Backslashes are unescaped only in text with escaped quotes, so UNC paths keep both backslashes (R3-N3). The ADR names the one-word-login over-hide (R3-N4). The seeded test now pins single-case keys (at least 495 of 500 lower and upper case, at 32 and 40 characters) and 20-character base64url keys (at least 485 of 500). After the fixes: typecheck and format check pass, the support-report tests pass (8 of 8), and full `pnpm test:db` gives 1372 tests, 1338 pass, 29 skipped, 5 fail (the known PowerShell-wrapper tests that need Windows). Review 4 (1 Low, 1 nit) fixed: `sha256-<hex>` style digests and CamelCase names with acronyms (`HTTPSConnectionPool`, `ChatGPTPlanConnection`, `DefaultEndpointsProtocol`, `XMLHttpRequestUpload`) stay readable, while a random value after a digest name is still hidden (R4-L1); the ADR says short random tokens are caught best-effort and the preview is the final check (R4-N1). The pinned leak rates are unchanged and still pass. After the fixes: typecheck and format check pass, the support-report tests pass (9 of 9), and full `pnpm test:db` gives 1373 tests, 1339 pass, 29 skipped, 5 fail (the known PowerShell-wrapper tests). Review 5 (2 Low) fixed: a CamelCase piece reads as a word only with enough vowels, no long consonant run and at most 14 letters (R5-L1), and runs of 20 or more letters in one case are judged by vowel share and consonant runs (R5-L2). New pinned leak limits per 500: lower case with one digit at most 40, random CamelCase-shaped at most 40, lower and upper case 32 letters at most 25, lower case 20 letters at most 80; long joined words and real names stay readable. After the fixes: typecheck and format check pass, the support-report tests pass (10 of 10), and full `pnpm test:db` gives 1374 tests, 1340 pass, 29 skipped, 5 fail (the known PowerShell-wrapper tests). Review 6 (1 Low, 1 nit) fixed: Capitalized CamelCase pieces get a looser word test (a vowel, no run of five consonants, known two-letter words such as Of), and a name passes only when at least a fifth of its word letters are vowels and at most one consonant pair is unusual in English, so `LengthCheckFailedError`, `StrengthMeterComponent`, `JavaScriptHeapOutOfMemory` and `NetworkFirstStrategy` stay readable while the CamelCase-shaped leak limit holds (160 of 3000 in the sampler, same as before) (R6-L1); `name=value` with a readable name is judged by the value only, so `DefaultEndpointsProtocol=https` stays readable (R6-N1). The ADR records the accepted 20-letter lower-case rate. After the fixes: typecheck and format check pass, the support-report tests pass (10 of 10), and full `pnpm test:db` gives 1374 tests, 1340 pass, 29 skipped, 5 fail (the known PowerShell-wrapper tests). Review 7 nit (R7-N1) fixed: `y` counts as a vowel in the consonant-pair check and a two-letter Capitalized prefix such as `Ng` is allowed as one unusual pair, so `ByteLengthQueuingStrategy` and `NgZoneStableEvent` stay readable; sampled leak rates are unchanged. After the fix: typecheck and format check pass, the support-report tests pass (10 of 10), and full `pnpm test:db` gives 1374 tests, 1340 pass, 29 skipped, 5 fail (the known PowerShell-wrapper tests). No review findings remain.

Limitations: the failure list reads recorded failure states only (no service log lines). Product builds keep their failures in files, not the database, so a failed build shows here only through its workflow, autopilot or model-request rows. Redaction is pattern-based and errs on hiding too much.

## November 15 update — study effort timer (ADR-0122, migration 72)

What now works: on the Study page, an assisted (`human_in_loop`) attempt times each intervention step. Opening "Record human intervention" starts the step; the box above the form shows, live, active time, time waiting on the studio, time on the page without editing, and time with the page not in front; saving the intervention records them with it and starts timing the next one while the form stays open. Only the attempt's own participant is timed (not the owner acting on their attempt). "Measured on this attempt" totals the timed steps and counts unfinished ones. The study export carries `measured_effort` per attempt beside the reported minutes, labelled as the operator's timing (not participant data) for synthetic studies. The server refuses timing for other conditions, terminal or expired attempts, another person's step, a step already measured, or totals longer than the step lasted on its clock. Fixture/synthetic only; nothing live.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; `tests/src/study-effort.test.ts` (clock buckets, overrun check, store rules including owner, other-attempt, expired and terminal refusals, export labels, append-only tables, HTTP route and its empty body) plus `study.test.ts`, `study-api.test.ts` and `storage.test.ts`: 22/22 pass; full `pnpm test:db` after review 1: 1368 tests, 1334 pass, 29 skipped, only the 5 known PowerShell-wrapper failures; the browser walk (`tracking/evidence/study-effort-timer/`, fixture, $0) passes 9 of 9, including two interventions in a row. Review 1 (2 Medium, 3 Low, 4 nits; `/mnt/project-files/reviews/PR221_STUDY_EFFORT_TIMER_REVIEW_2026-11-15.md`) fixed.

## November 15 update — command palette and shortcuts (F6, ADR-0119, no migration)

What now works: Ctrl+K (Cmd+K) opens a command palette that searches forms, every tab, problems, recent and matching records and other workspaces, and opens what is chosen; nothing runs from it. "?" opens a keyboard shortcuts sheet (not while typing); Ctrl+. still opens or folds the side panel. Forms are listed by workspace role; records come from the access-checked search route and open through the destination check. Web only: `palette-rules.ts`, `command-palette.tsx`, `palette.css`, one mount in `main.tsx`.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; new `web-palette.test.ts` (9 tests: every tab listed, forms by role, items only navigate and the component never writes, ranking, groups, arrow keys, Ctrl+K/Cmd+K and "?" kept out of text fields, shortcut list and Ctrl+. kept); full `pnpm test:db` 1373 tests: 1339 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures. A Playwright walk of a fixture studio (ports 5183/4330/4340, throwaway database): Ctrl+K focuses the search field, "decide" then Enter opens Projects › Decide, Esc closes and focus returns to the workspace picker, a problem opens Decide on it, "?" opens the sheet with focus on Close, "?" typed in Search's field stays a character; axe-core (WCAG 2.2 AA and best practice) found no violations with the palette open in dark and light and at 390 px, or with the sheet open. No live run.

Review 1 (4 Low, 4 nits; `/mnt/project-files/reviews/PR223_COMMAND_PALETTE_REVIEW_1_2026-11-15.md`) fixed. A "Go to…" button in the top bar opens the palette for mouse, touch and phone users (L-4). The Esc chip is now a real Close button, named "Close Esc" (L-4). The footer says "Esc close" instead of a "?" hint that didn't work while typing (L-1). Both dialogs keep Ctrl/Cmd+. from the side panel behind them, as they already did with Esc (L-2). A failed record search is shown in the palette, not only to screen readers (L-3). Ctrl+K needs no Shift and uses Cmd only on a Mac (N-1). Recent and matching records are merged newest first and cut to 6 and 8 (N-2). "Start an autopilot" says "Opens Autopilot" (N-3). The result count's live region stays mounted (N-4). Rewalk on a throwaway studio (5183/4330/4340) confirmed each fix, including a 500 from the search route, and axe found no violations (palette, sheet, error, 390 px). Full `pnpm test:db` after the fixes: 1373 tests, 1339 pass, 29 skipped, only the 5 known PowerShell-wrapper failures; typecheck and format check pass. Review 2 (1 nit) fixed: the palette's keyboard-hint footer is hidden at phone widths.

## November 15 update — project report export (F3, ADR-0117, no migration)

What now works: **Projects › Path** has **Download project report**, a Markdown file of the workspace built from its records alone (no model call, nothing stored, nothing audited as a change). It covers each problem's statement and affected users; its claims (and those backing its options) with evidence status, source, stance, freshness, quote and passage locator; every option, rejected and archived ones too, with rank, score, reviewer disagreements and gate concerns; every selection with dispositions, reasons and what would change them; humility reviews and their dissent; people's decisions and interventions and where work waited for a person; autopilot runs; specs with their freeze and checks (held-out cases counted, never shown); builds with QA and package checks, failures, limitations and feedback; proposals; requests and money from the budget records (unknown outcomes called out, not counted as zero); and limitations. Fixture workspaces are labelled throughout. Credentials and personal paths are removed with the runbook's redaction. Any member can download it; a non-member gets NOT_FOUND.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; `tests/src/project-report.test.ts` 3/3; full `pnpm test:db` 1367 tests: 1333 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures; `pnpm test:dev-safety` 19 pass, 3 skipped.

Review 1 (1 Medium, 8 Lows, 6 nits; `/mnt/project-files/reviews/PR224_PROJECT_REPORT_REVIEW_2026-11-15.md`) fixed. Plan requests are counted through the workspace's plan connections (chat, verification and qualification too) by purpose and state, with open ones flagged (M-1). Fixture amounts read as simulated units (L-1). Stored words outside the known tables are escaped (L-2). Artifacts without a manifest are counted (L-3); after review 2 (R2-L1), product records are no longer called unpackaged builds and are mentioned apart as catalog records the report does not cover. The intervention cut count is exact (L-4). Denied evaluations are listed apart from attempts (L-5). Unreadable spec checks say so (L-6). Humility reviews, options, selections and feedback are capped (L-7). New store tests cover unknown, in-flight and denied reservations and run-less plan requests (L-8). The nits are also fixed: no stray full stop after a question, blank lines, trimmed amounts, review subjects named, a ranking-snapshot note and these docs. The reviewer walked the button in a browser in three seeded fixture workspaces.

Checks after the review-1 fixes (cloud, throwaway PostgreSQL 16): `pnpm typecheck` and `pnpm format:check` pass; `project-report.test.ts` 3/3; full `pnpm test:db` 1367 tests: 1333 pass, 29 skipped, only the 5 known PowerShell-wrapper failures; `pnpm test:dev-safety` 19 pass, 3 skipped.

Not covered: details of builds that failed before a manifest was written (counted only), reviewer comments (manifests record only repairs), and claims not linked to a listed problem or option (counted only).

## November 15 update — Monitor › Storage and a confirmed cleanup of old build workspaces (F10, ADR-0121, no migration)

What now works: **Monitor › Storage** (`#/monitor/storage`) shows, for each project you own, the disk used by product repositories, build workspaces, packages, build and run records, uploaded files, and preview counts (previews keep no files of their own). The studio owner also sees the qualification product stores; backups are named but not measured, since they go to a folder you choose. **Remove old build workspaces** lists exactly what it would remove and why everything else stays, asks you to confirm that exact list, removes only task and merge checkouts that are clean, saved on their branch, unchanged for the days you pick (14 by default) and, for a task, already in a verified package whose files still match their recorded hashes. Every verified package is hashed before and after; the cleanup is recorded in the audit (`storage.cleanup.intent` before, `storage.cleanup.outcome` after) and listed on the page. Products in a project with a thesis study, or with a build running, are never touched. A removed task's commits stay on its branch; building that task again, or packaging one of its builds, brings the checkout back first. Migration 71 was reserved and is not used. Review 1 (2 Medium, 5 Low, 5 nits) fixed: workspaces with ignored files are kept; a removal Git can't finish moves the leftover to `worktrees-removed/` instead of leaving a broken folder; study projects themselves are protected; planning takes no Git index lock and measures only your products; the CLI brings removed checkouts back too; an interrupted cleanup shows in history. Review 2 (2 Low, 1 nit) fixed: a folder is moved aside only when Git truly can't open it (never on a path mismatch or a failed Git list); a leftover that couldn't be moved gets advice that works and is named on the next plan; moved-aside folders are shown on the page with their size and folder; `build-status` stays read-only. Review 3 (1 nit) fixed: a build start that moves a leftover aside says so in one line on the Build page.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass. `tests/src/storage-cleanup.test.ts` (7 tests) passes: removal and restore, every keep reason, re-judging at removal, a merge workspace, the route's confirmation, intent and outcome, and the store's owner-only listing and audit chain. Full `pnpm test:db`: 1370 tests, 1333 pass, 29 skipped, 8 fail. Five are the known PowerShell-wrapper failures. The other three were the test database's role (it could not stop backends or set the replication role); after granting that, `broker`, `copy-connection` and `desktop-lock-order` pass 21/21 on rerun. `pnpm test:dev-safety`: 19 pass, 3 skipped. Browser walk (`tracking/evidence/storage-page/`): 12/12 checks pass, fixture provider, $0.

## November 15 update — whole-app UX pass and docs refresh (no migration or ADR)

What now works: a walk of all 27 tabs (Standard dark at 1440, 1024, 768 and 390 px; Advanced and the light theme at 1440) on a throwaway studio found no axe, overflow, small-target or console problems, and 13 visual ones, all fixed: boxed sub-section headings no longer sit 24 px low (Autopilot, Discover, Proposals) and their intros read like page intros; buttons and labels in one-line rows share the row's centre line (Files, Search, Activity, Chat); small notes directly in a panel are 12 px again; Overview's Catalog kind column fits "Humility review" and its run rows name their project; Decide's side-by-side cards run the option kind into the title; Discover's start cards keep their text under the title, and its theme note and Hide line up; the Sell tab's heading says Sell; Devices explains pairing in plain words with each command on its own line; Reset fields sits beside the heading at phone width. The audit L-3 docs refresh is done (`docs/CURRENT_STATUS.md`, `docs/CODE_AUDIT_AND_PRODUCT_GUIDE.md`, `README.md`). Evidence, the list and what was left alone: `tracking/evidence/whole-app-ux-pass/`.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; `ux-sweep.mjs` after the change (162 shots) is clean; the border sweep still finds 0 touching boxes in both views with folds open; `row-align.mjs` finds no misaligned row. Full `pnpm test:db`: 1364 tests, 1330 pass, 29 skipped, the 5 known PowerShell-wrapper failures; `pnpm test:dev-safety` 19 pass, 3 skipped.

## November 15 update — S0: one studio spending manager (ADR-0113, migration 69)

What now works: the studio-wide ceiling, spending limits and the usage indicator's API cost are readable and changeable only by the studio spending manager, not by every workspace owner. On upgrade the manager is whoever made the latest ceiling or limit change, else the human owner of the oldest workspace (Jordan, on his studios); on a new studio it is the first person to create a workspace. A person whose run the ceiling or a limit refuses sees the reason code and "Your run is waiting on the studio spending limit…" with no amounts; the amounts go to a record only the manager reads, listed under Settings → Spending limits with the workspace name. A final study attempt refused by the ceiling or per-run limit records no studio-wide amounts either. Settings shows the manager "Spending manager: you" and anyone else one plain line instead of the spending panels. Notifications (N1–N3) are not built.

Checked in the cloud container on a throwaway PostgreSQL 16 database: see the PR for the typecheck, format and `pnpm test:db` results. New `tests/src/spending-manager.test.ts`: acceptance check S0-1 at the API with two workspace owners (A reads and changes the ceiling and a limit; B gets 403 with no amounts before and after creating a second workspace; A's per-run limit, a per-model limit and the ceiling each refuse B's dispatch, and B's reservation shows only the waiting text while A's view holds the amounts); a refused final study attempt's event and error hold no limit or ceiling amount (`spending-limits.test.ts`), the upgrade from schema 68 in three cases (latest ceiling changer, latest limit changer, oldest human owner when there were no changes, past an older agent-owned workspace), and a new studio (system actor assigns no one; three people creating workspaces at once leave exactly one manager; the row cannot be changed or deleted). No live run, and the dev studio is not upgraded.

## November 15 update — stray tool-call lines before a role's json fence (ADR-0115, no migration)

- **What works.** Plan-route builds now accept a builder or reviewer answer that starts with up to 8 invented one-line `<invoke …>…</invoke>` or `</invoke>` lines before its one json fence, as claude-sonnet-5-5's H4 answer did (record `49fe5782`). The lines are dropped and counted in `call-N-answer-form.json`; anything else around the fence still fails.
- **Frozen benchmarks unchanged.** v5 recipe benchmarks still grade one fence only (their attempts' plans say so). New frozen `p14-larger-ledgercheck-v6` (same task, cases and pass bars as v5) allows the lines, and a pass on it lifts the larger Python build label (ADR-0112).
- **Checks run (cloud):** typecheck; format; new tests in `role-answer-invoke.test.ts`, `build.test.ts` (default drops and records the form and mode; a plan naming `one_json_fence` stops), `recipe-qualification.test.ts` (H4 form fails v5, qualifies v6; v6 equals v5 but for its answer form), `web-recipe.test.ts` (a v6 pass lifts the larger label only on its own roles). `pnpm test:db` at 6504bb4 (PostgreSQL 16): 1,371 tests, 1,337 pass, 29 skipped, 5 fail, the known PowerShell-wrapper tests (422, 440, 802, 806, 896); `pnpm test:dev-safety` 19 pass, 0 fail. Review 1 fixes rerun: see the handoff.
- **Not done:** no live run. Requalifying Claude on v6 needs Jordan's typed OK.

## November 15 update — autopilot fixes from the third live rerun (no migration or ADR)

These fix the findings in `/mnt/project-files/reviews/LIVE_AUTOPILOT_RERUN_205_2026-11-15.md` (autopilot e8b36bd9 on main 42dce84).

- **Usage limit.** A plan refusal for the account's usage limit (`quota_exhausted`) is now its own stop kind, `usage_limit`. It ends as limit reached rather than needs an approval, and offers "Continue after the usage limit resets" instead of "Fix the connection" (`refusalStop`). A failed step is not retried while the autopilot's plan connection shows its usage limit reached; it stops on that limit instead.
- **Failed-step note.** It now reads "Assess the options failed: …" instead of "ended failed: failed" (`failedNote`).
- **Gather questions.** They shorten the option and problem titles and name at most two unknowns, so the question stays whole.
- **Note length.** `fitNote` keeps at least two fifths of a note for its reason.
- **Gather loop.** A gather round asked for after the unknown ratings did not shrink is not run; the choice goes to the person or the settings, and the stop says why (`unknownCount`, `unknowns` on the gather request).
- **Search note.** The claim count reads on in lower case after "Claims so far:".
- **Continue from Decide.** After confirming gates under Decide, Jordan could not find where to continue. Decide's options page now names the autopilot waiting on that problem and offers "Continue the autopilot from <stage>" there (`waitingAutopilot`, `WaitingAutopilot`). An autopilot past its end time no longer offers Continue anywhere (`autopilotContinuable` checks the end time; the store still refuses it with `EXPIRED`). Ending its routine approvals does not depend on the end time.

Checked in the cloud container on a throwaway PostgreSQL 16 database:

- `pnpm typecheck` and `pnpm format:check`.
- `autopilot.test.ts` and `web-discovery.test.ts`: 79/79 pass.
- Full `pnpm test:db` on 74e2ed5: 1324 tests, 1290 pass, 29 skipped, the 5 known PowerShell-wrapper failures. Weight-scenario notes now read in words ("evidence support is left out", `scenarioWords`), after the continued run's choose note showed "changes under without evidence_support". The continued run (Jordan's typed OK) then finished autopilot e8b36bd9 with a proposal: "Human-led handoff diagnosis before selecting an intervention" (recommend alternative), 28 calls for 28 plan requests, $0 new spend.

Review 1 (2 Low, 6 nits; `/mnt/project-files/reviews/PR211_REVIEW_1_2026-11-15.md`) fixed. The usage-limit stop now says to recheck usage under Models and connections once the limit resets, then continue, because the connection stays marked used up until then (L-1). Its wording names no single provider (N-2). It is used only when nothing else about the connection needs fixing (N-1). New runner-level tests cover the usage limit, with no retry, and the stalled gather stop (L-2). The first of these found that a failed web search under the usage limit was skipped instead of stopping; that is fixed. `fitNote` keeps a short reason it made room for (N-3). The stall note names both counts (N-4, `stalledNote`). Failure reason codes read as words (N-5). `cutWords` moved to contracts, replacing the domain copy (N-6). Review 2 (4 nits) fixed: Decide offers no Continue while an autopilot is running on that problem (N-1); only the result message is a live region (N-2); the card hides at the end time while Decide stays open (N-3); a usage-limit stop that also hit a request cap names that cap's step (`capAlso`, N-4). Review 3 (1 nit, 1 optional) fixed: `capAlso` names the per-run cap only when the reason says so and quotes any other cap; Decide offers no Continue while another autopilot runs in the same run. Main merged with #208, #210 and #212. Full `pnpm test:db` on 56768ae: 1356 tests, 1322 pass, 29 skipped, the 5 known PowerShell-wrapper failures; typecheck and format check pass.

## November 15 update — sidebar, borders and top bar polish (no migration or ADR)

What now works: in the sidebar the theme button (named by its action, "Use light theme"/"Use dark theme") sits above Standard/Advanced, both above the divider, which now sits above "Local control"; the top bar's Model and usage pills line up with the other items (they had the global `details` top margin); Back to top sits 24 px in from the panel's right border, in line with its content; a button on its own line keeps 12 px from the box under it (fixes "Record this selection", "Assess again" and "Refresh devices" touching boxes). Evidence and the border sweep script: `tracking/evidence/ui-polish-borders/`. Web CSS and `main.tsx` only. Checked in the cloud on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db` at 540c2ab (main with #213 merged in) 1351 tests, 1317 pass, 29 skipped, 5 known PowerShell-wrapper failures; the border sweep reports 0 touching pairs on all 27 tabs (26 plus the Autopilot page) in both views with folds open. Review 1 (1 Low, 3 nits) fixed.

## November 15 update — larger Python builds labelled as unqualified trials (ADR-0112, no migration)

What now works: a Python build whose exported package has more than one non-empty `.py` file, or whose task froze more than 10 cases, is packaged as an unqualified trial (manifest `toolchain.role_qualification`, a limitation note, the gallery label) unless its own connection, model and role prompts passed `p14-larger-ledgercheck-v5`. Small Python builds are unchanged. This makes ADR-0105's "Claude route qualified for small builds only" true in the app without blocking larger Claude builds. Today it also labels GPT-6 Astra's larger Python builds until it passes the larger benchmark under builder/2, and every larger build on the two routes without plan roles (the dollar broker and the ChatGPT-plan Codex builder), which no qualification can lift. The Build page says before a Python build whether its package will (more than 10 frozen cases) or may (more than one Python file) be a trial, and a Python product shows when its newest package is one.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db` 1356 tests: 1322 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures; `pnpm test:dev-safety` 19 pass, 3 skipped. New tests: `pythonBuildScale` (including empty `.py` files) and `unqualifiedTrial` at both scales (`web-recipe.test.ts`), the small limits read from the frozen benchmarks (`recipe-qualification.test.ts`), packaged builds with and without a matching larger pass and a no-roles larger build that is always a trial without a lookup (`artifacts.test.ts`), and the Build page's Python note and `recordLine` wording (`web-build-qualification.test.ts`). No live run.

## November 15 update — the Autopilot page (ADR-0111, no migration)

What now works: **Autopilot** is its own page in the left nav, just below Projects (`#/autopilot/run`). It holds the whole autopilot flow: autopilots working or waiting for you first (steps as they happen, Stop, what to do next, **Continue the autopilot from …**, Allow and continue), then the start form, How much is automated, Autopilot settings (now its own section) and earlier autopilots, folded. The nav entry counts autopilots waiting to be continued and shows a dot while one works. Discover no longer holds the autopilot panels; its Run it for me choice opens the page. A stopped card's Search the web and Open the exploration go to Discover and open that panel.

Review 1 (1 High, 6 Lows, 7 nits) fixed: an autopilot past its end time no longer shows Continue or counts as waiting. It moves to Earlier autopilots, even while the page is open.

Review 2 (3 Lows, 3 nits) fixed: an ended card under Earlier autopilots says why it ended instead of "Waiting for you"; How much is automated no longer counts an expired autopilot; names load once instead of every refresh; the server's Allow and continue refuses an expired autopilot as `EXPIRED`, like Continue.

Checks (cloud container, throwaway PostgreSQL 16): `pnpm typecheck` and `pnpm format:check` pass, and so do the targeted web and autopilot suites. Full `pnpm test:db` at 3ed9c34 (after review 2): 1351 tests, 1317 pass, 29 skipped, and only the 5 known PowerShell-wrapper failures. Re-review 3 found nothing left. The browser walk (`tracking/evidence/autopilot-page/`, fixture provider, $0) passes 22 of 22 checks, including an autopilot whose end time passes while the page is open and a link to one autopilot (`#/autopilot/run?ws=…&id=<autopilot id>`) that opens its card.

## November 15 update — Windows web build fixed; packet A and H records (PR #212, no migration or ADR)

What now works: `node apps/desktop/build-studio.mjs` builds on Windows again. PR #201's licence list walked up from each viewer library's entry comparing backslash paths against `/node_modules/`, reached the drive root and failed with `ENOENT C:\package.json`. The walk (`apps/web/src/package-root.ts`, used by `apps/web/vite.config.ts`) now works in forward slashes on every platform, keeps POSIX names with a backslash intact, and stops with a clear error instead of reading a drive root. On Linux the built `THIRD_PARTY_LICENSES.txt` is byte-identical before and after (23 packages). New test `tests/src/web-package-root.test.ts` runs the walk with Windows (drive, pnpm store, scoped, UNC) and POSIX path rules; the old code walked to `C:\` on the same input.

Records: `tracking/evidence/recipe-qualifications/2026-11-15-installed/` holds the installed-app packet A (GPT-6 Astra, passed: p15 3/3, p14 3/3 with 21/21 extended cases) and packet H (claude-sonnet-5-5, H1 failed 1/3 held out on a code fence) records at $0, with a README. They are bound to builder/1, so after #207 they no longer count.

Rerun under builder/2 (`tracking/evidence/recipe-qualifications/2026-11-15-rerun/`, installed app at fdc7ce0c, Jordan's typed OK, $0): GPT-6 Astra qualified as builder on `t12-builder-v3`; claude-sonnet-5-5 qualified as builder (`t12-builder-v3`) and reviewer (`t12-reviewer-v3`) and on `p15-small-signup-v5` 3/3, and failed `p14-larger-ledgercheck-v5` on attempt 1 because its answer began with a stray `<invoke …>` preamble before the fence. Not done: `p15-small-signup-v5` (and `p14`) on the ChatGPT connection under builder/2, so its web builds carry the trial label until then. Owner decision 11:29 UTC: the Claude route stays qualified for small builds only. The app does not enforce this yet (Python builds carry no trial label and `p14` gates no build), so it is a written rule for now. Enforced as a label by ADR-0112 (PR #215). The follow-up path to larger builds is in ADR-0105.

Checked in the cloud container: typecheck, format, `pnpm test:db` (1350 tests: 1316 pass, 29 skipped, the 5 known PowerShell-wrapper failures) and `pnpm test:dev-safety` (19 pass, 3 skipped). On Windows, `build-studio.mjs` from f78d684f built, and its `THIRD_PARTY_LICENSES.txt` lists the same 23 packages as Linux.

## November 15 update — spec drafting fixed after its first live qualification (B2 follow-up; ADR-0107 amendment)

The first live `spec-cases-v1` qualification (gpt-6-astra, ChatGPT plan, dev studio at main 334d0e5 schema 67, 8 requests, $0) failed every case as `schema_invalid`: the drafting instructions never listed an acceptance check's fields, so the model wrote `name` instead of `statement` and left out `measure` and `flow`. Fixed: instructions `spec-draft-v3` list the fields; benchmark `spec-cases-v2` (same programs and pass bar; v1 kept as it ran); the Qualify result row names the drafting-specs role. A recorded view of v1's held-out results now refuses a v2 start (they are the same held-out cases), a hand-made start of v1 is refused in words, and v2's hash is pinned. Not yet run live: a `spec-cases-v2` qualification (about 8 requests, $0; needs Jordan's typed OK). Checks: typecheck, format check, full `pnpm test:db` (1316 tests, 1282 pass, 29 skipped, the 5 known PowerShell-wrapper failures) and the fixture browser walk again (7 of 7, 0 axe violations).

## November 15 update — build roles may wrap their answer in one code fence (ADR-0110, no migration)

What now works: the builder and reviewer may answer with their JSON inside exactly one ` ```json ` (or bare ` ``` `) fence and nothing else, in builds on the plan route and in qualifications on the new frozen versions `t12-builder-v3` and `t12-reviewer-v3` (same cases as `t12-builder-v2` and `t12-reviewer-v2`, which stay strict). Qualify a model offers the v3 versions. Any other text around the answer still fails. The failed Claude Code `t12-builder-v1` record (`7c054251`) stays as it is.

Checked in the cloud container on a throwaway PostgreSQL 16 database: see the PR for typecheck, format and `pnpm test:db` counts. New tests: `tests/src/role-answer-fence.test.ts` (accepted and refused forms, the marker only on build-role classes, v3 equal to its sources), a plan qualification test (fenced answers qualify on a marked version, fail a strict one, prose around the fence fails, the patch scorer gets the inside) and a build test (fenced builder and reviewer answers reach review with `call-N-answer-form.json`; prose around the fence stops the build with nothing applied). Not run: packet H again on the installed app (needs Jordan's fresh typed OK).

Review 1 (3 L, 5 nits; `/mnt/project-files/reviews/PR208_REVIEW_1_2026-11-15.md`): the dollar route now refuses fence-accepting benchmarks; only JSON whitespace is allowed outside the fence; the frozen files' hashes are pinned; main merged. After #207 merged, `t12-builder-v3` was re-cut from `t12-builder-v2` (builder/2), before any record. Packet H can rerun after this PR merges, with Jordan's fresh typed OK.

## November 15 update — room for bigger programs (B4; ADR-0109, migration 68)

What now works (schema 68, code only; no live run): the builder prompt is `builder/2`. A builder may send a round in parts (`complete: false` asks for another request; one request always stays for the reviewer) and may send exact `{find, replace}` edits instead of whole files. Nothing is applied until the round's last part, then the whole round goes through the scoped CAS tool as one commit; a crash or stop mid-round applies nothing, and a refused part (wrong base, an edit that does not match exactly once) or a part asked for with no request left refuses the whole round as repair feedback. A build may state up to 30 cases, 5 repair rounds and 20 requests (defaults stay 1 repair round and 2 + 2 per round). Plan and Codex builds are no longer held to 14,000 bytes of task files (the connection's input cap binds). The Build form offers the larger limits and states the time limit they imply (every case of every round at its recipe's case limit, every request at 2 minutes, plus 10 minutes) before anything is approved; the timeline says when a round came in parts. Frozen study builds keep builder/1.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck`, `pnpm format:check`, `pnpm test:dev-safety` (19/19), the web bundle build, and a full `node --test` run of `tests/dist` (1269 tests: 1233 pass, 29 skipped, 7 failed: the 5 known PowerShell-wrapper failures and two tests whose expected wording named the old caps, since updated and re-run). New and changed suites re-run after the fixes: `build-parts.test.ts` (7, new), `web-build-limits.test.ts` (2, new), `build.test.ts`, `build-progress.test.ts`, `build-blockers.test.ts`, `routing-domain.test.ts`, `plan-connections.test.ts`: 119 tests, 117 pass, 2 skipped (opt-in WSL2), 0 fail. The build tests use the test-double executor: not isolation evidence.

Review 1 of PR #207 fixed (ADR-0109 amendment): the package manifest takes 30 cases and 20 request ids; a round whose edits push a file past 131,072 characters or that changes more than 100 paths, an overlapping `find`, and a later part too large to send are each refused as repair feedback instead of stopping the build; later parts no longer resend staged files; the ADR says the builder qualification does not test parts; the requests select resets when repair rounds change; broker builds count their 30 s call timeout. Re-checked: `pnpm typecheck`, `pnpm format:check`, the web build, `build-parts.test.ts` 12/12, and a full sequential `node --test` of `tests/dist`: 1284 tests, 1250 pass, 29 skipped, 5 failed (the known PowerShell-wrapper tests).

Review 2 fixed (L-5): on the plan route a later part is also checked against the connection's input cap (read at the build's preflight) and refused as round feedback instead of stopping the build; main merged (migrations 66, 67, 68 in order).

Not done: every builder qualification must be earned again under builder/2 (plan role `patch_build` with the new frozen `t12-builder-v2`, then the B1 recipe qualifications); the frozen `p14-xl-v1` benchmark (10 to 15 files, about 800 lines, 25 cases) and its 3 live attempts. Both need Jordan's typed OK.

## November 15 update — autopilot fixes from the live rerun on main 9172584 (no migration or ADR)

Fixes findings 1–7 of `/mnt/project-files/reviews/LIVE_AUTOPILOT_RERUN_MAIN_2026-11-15.md`. Accepting a web claim whose proposal quotes one passage twice adds one support row per passage instead of failing with a raw `claim_support_active` error, and a contract refusal while the autopilot accepts claims is reported in its own words. A discovery's "Claims so far" summary replaces the earlier one, so it no longer says claims wait after they were accepted. Autopilot notes are cut at a word (`cutWords`, `fitNote`), the choice's gather note keeps its ending and names at most three options (`namesOf`), and a gather round says once how many recorded claims it linked. A finished workflow step keeps only the calls its work used (`#trimSpent`: attempts or plan requests, only when nothing is in flight or unresolved), so the 40-call budget is no longer held by worst-case reservations. A gather round asks what evidence shows the option's unknown criteria for the problem (`gatherQuestion`). The autopilot form takes an optional search question and says when a search with no question or interests starts from broad public topics.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck`, `pnpm format:check`; new tests for the duplicate-passage admission and the replaced summary (both fail on main), trimmed reservations on the main autopilot path, and the note and question helpers. Full `pnpm test:db`: 1270 tests, 1235 pass, 29 skipped, the 5 known PowerShell-wrapper failures, and one autopilot test whose tight-limit path now reaches assessing because the exploration gives back its unused call (updated; `autopilot.test.ts` and `web-discovery.test.ts` then 73/73). Not run: a live autopilot rerun (needs Jordan's typed OK).

Review 1 of #205 (4 L, 6 nits; `/mnt/project-files/reviews/PR205_REVIEW_1_2026-11-15.md`) fixed on November 15: unused calls are given back from the step that holds them, also when Continue carries on an earlier attempt's workflow or a stopped step's workflow finishes later (`trimSpent`, `spentCandidates`); the other three "reason + next" fallback notes are cut at a word (`fitNote`); a later gather round never repeats a question and searches the next option, then the problem (`nextGatherQuestion`); a contrary quote that shares a page with a supporting one is named in that row's rationale; a pre-mark explanation is replaced too and the count always fits; doc comment, `fitNote` empty reason, `researchOn` and `aria-describedby` on the question, `cutText` for the admission justification. Checked: typecheck, format, new negative tests for the call release (unknown, in flight, still working, used it all, carried on, failed then retry, no double give-back), `autopilot.test.ts` and `web-discovery.test.ts` 75/75, full `pnpm test:db` 1272 tests, 1238 pass, 29 skipped, the 5 known PowerShell-wrapper failures.

Review 2 of #205 (1 L, 3 nits; `/mnt/project-files/reviews/PR205_REVIEW_2_2026-11-15.md`) fixed on November 15: the retry-a-failed-step note and five more stop and done notes keep their ending (`fitNote`, which now also drops an empty ending cleanly); a finished, settled workflow's use is read once per runner (`spentSettled`); every distinct quote that loses its page's row, including a second contrary quote with no supporting one, is named in the kept row's rationale (`droppedQuotes`). Checked: typecheck, format, `autopilot.test.ts` and `web-discovery.test.ts` 76/76, full `pnpm test:db` 1273 tests, 1239 pass, 29 skipped, the 5 known PowerShell-wrapper failures.

Review 3 of #205 (3 nits, nothing at Low or above) fixed on November 15: `droppedQuotes` names a repeated quote once and, past two, counts the rest; the gather "Going back to…" note and the approval stop keep their next step whole (`fitNote`). Checked: typecheck, format, `autopilot.test.ts` and `web-discovery.test.ts` 76/76, full `pnpm test:db` 1273 tests, 1239 pass, 29 skipped, the 5 known PowerShell-wrapper failures. PR marked ready for review.

## November 15 update — the dev studio moves off the installed app's ports (ADR-0108, no migration)

What now works: `pnpm dev` (and `dev:api`, `dev:web`, `smoke`, `pnpm cli`) default to 5273/4410/4420, so a dev studio and the installed app (5173/4310/4320, unchanged) can run at once. When a port is busy, the installed app's status window, `pnpm dev` and `dev:api` name the program holding it (`node.exe (process 1234)`) where the system can tell. `pnpm dev` moves a default port that an unrelated program holds to the next free one and prints the new address; it refuses, naming the holder, for an explicit port, OIDC sign-in, `CREATOR_PORT_FALLBACK=off`, or another Creator Agent already answering there. The installed app never falls back (reasons in ADR-0108).

Checked in the cloud container: `pnpm typecheck`, `pnpm format:check`, the new `tests/src/dev-ports.test.ts` (8), the service-config test, the studio-service tests (the API accepts the window's origin on 4310; the PORT_IN_USE message names this test process), and a run of `scripts/dev.mjs` with 4410 held by another program (API moved to 4411, Vite's `/api` proxy followed, health answered through 5273) and a second `pnpm dev` refused because a Creator Agent answered on 5273. Full `pnpm test:db`: see the PR.

Review 1 of #204 (1 M, 4 L, 6 nits; `/mnt/project-files/reviews/PR204_REVIEW_1_2026-11-15.md`) fixed on November 15: one studio per database whatever its ports (`takeStudioLock`, a session advisory lock held by `pnpm dev` and the installed studio service; the second is refused naming the first, the installed app with `STUDIO_RUNNING`); the native acceptance harnesses pin the app ports; a paired worker links to the web app in front of its API; Windows lookups use System32 paths and run netstat v4/v6 together; docs (`LOCAL_STUDIO.md`, desktop README, the shared cookie slot), the CLI login hint when the API moved, the preview label, `CREATOR_PORT_FALLBACK` spellings, ADR wording. Jordan's `.creator/studio/*.ps1` set no ports. Checked: typecheck, format, `dev-ports.test.ts` 11/11, new `studio-lock.test.ts` (2, incl. the review's repro: a second `scripts/dev.mjs` on the same database on all-different ports exits 1 naming the first, and starts once the first stops), a studio-service test for STUDIO_RUNNING, full `pnpm test:db` 1281 tests, 1247 pass, 29 skipped, the 5 known PowerShell-wrapper failures; `test:dev-safety` 19/19; a manual run with 4410 and 4420 held printed both moves and the CLI login with `CREATOR_API_URL`. Review 2 (4 L, 2 nits; `/mnt/project-files/reviews/PR204_REVIEW_2_2026-11-15.md`) fixed on November 15: a dropped lock connection takes the lock again when the database is back, and the studio stops if another one took it meanwhile; the holder lookup is limited to the current database; `pnpm dev:api` takes the lock (local only); the dev launchers read `CREATOR_DATABASE_URL_FILE`; a malformed URL is a one-line message; a 10 s connect timeout on the lock connection. Checked: typecheck, format, `studio-lock.test.ts` 5/5 (terminated lock backend retaken; another studio waiting gets it and the holder is told to stop; two databases on one server; URL file, malformed URL, `dev:api` refused), `studio-service.test.ts` 9 pass 2 skipped (a serving installed studio stops with STUDIO_RUNNING), full `pnpm test:db` 1285 tests, 1251 pass, 29 skipped, the 5 known PowerShell-wrapper failures; `test:dev-safety` 19/19. Review 3 (2 nits) fixed on November 15: the desktop status window has its own title and hint for STUDIO_RUNNING and hides the studio window when the service stops for it (Rust, `studio.rs`; checked with `rustfmt --check` only); `pnpm dev:api` exits if it loses the lock before its servers are set up and stops cleanly after (test added). Checked: typecheck, format, full `pnpm test:db` 1286 tests, 1252 pass, 29 skipped, the 5 known PowerShell-wrapper failures; `test:dev-safety` 19/19. Not checked here: the Rust changes (the PORT_IN_USE hint and the STUDIO_RUNNING status; `cargo check` needs the Windows toolchain), the Windows `netstat`/`tasklist` path on a real PC (parsers unit-tested).

## November 15 update — specs drafted by a qualified model, checked by you (B2; ADR-0107, migration 67)

What now works (schema 67): Build › Write a spec has **Draft it with a model** for the owner. A model qualified on the new frozen `spec-cases-v1` benchmark proposes the requirements, acceptance checks and suggested cases (exact arguments, input and output for a command-line program; static web pages are not drafted, since the benchmark has no web case). The draft is shown beside the form with the model's notes, the studio's checks of the cases in plain words (contradictions, repeats, trailing spaces, missing final newline, no output, too few cases) and what the build will be checked against; the studio holds out about a third of the cases at random (cryptographic source), and the person can change the pick. **Use this draft** fills the form; nothing is saved, frozen or built until the person does it. Each automated check has **Add an edge case** and each of its cases **Explain this case** (held-out cases go to the model as a count, except the case being explained). A saved spec records which drafts went into it, whether they were edited and whether the held-out pick is still the studio's, worked out again on every save; the Build row says "Drafted by &lt;model&gt;, checked by you…". Each draft is one `specification` task request outside any run, admitted only for the owner's own press, on a connection allowing specification work and the selection's data class, and only with a qualification that ran the bundled `spec-cases-v1` file (by hash) under the exact drafting instructions and input, with every case's fingerprint (programs, broken versions and grader on fixed probes) still matching. Redacting the option clears every draft's words. Qualify a model lists `spec-cases-v1` with the role **drafting specs**; its grader runs the drafted cases (data only) against the studio's own reference program and four known-broken versions of each of eight programs.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck`, `pnpm format:check`, the new `tests/src/spec-draft-rules.test.ts` (8: reading replies, the case checks, the held-out pick, the drafting input, `spec-cases-v1` current and refused when changed, the grader accepting good case sets for all eight programs with every broken version catchable and refusing wrong, too few, weak or contradicting ones, the form's per-check request and route choice) and `tests/src/spec-drafts.test.ts` (the whole flow on PostgreSQL: no route and refusal before qualifying, the older labelling benchmark not admitting drafts, owner-only and build-option-only, one specification task with no run per draft under the fixed instructions, replay, the binding refusing any other request, edge case, explanation, an unreadable reply, the drafted mark on create and two revisions, redaction). A browser walk in fixture mode (`tracking/evidence/spec-drafts-ui/`): 7 of 7 steps, 0 axe violations in the form, no sideways scroll at 390 px; it found a contrast problem and a cramped button, both fixed. Full `pnpm test:db` (main with #200 merged): 1277 tests, 29 skipped; it found four Qualify several expectations that now count `spec-cases-v1` (fixed, `web-qualify-form` re-run: all pass), leaving the 5 known PowerShell-wrapper failures. Not run: a live qualification on `spec-cases-v1` (about 8 requests per route, $0 on a plan; needs Jordan's typed OK) and so no real model's draft yet.

Review 1 of PR #206 (3 Lows, 6 nits) fixed the same day: drafts admitted only from the bundled `spec-cases-v1` file by hash (L-1); a per-program fingerprint in each case, checked by the grader and the admission gate, with a test holding them (L-2); drafting refused for static web pages until a web benchmark exists (L-3); a stray source map removed; routes filtered by the connection's specification and data-class allowances and refused in words before recording; held-out cases sent as a count; Models and connections named with an Open button; no product choice to wrap on phones; ADR wording on the mark. Checks: typecheck, format check, the spec draft tests, the browser walk again (7 of 7, 0 axe violations) and full `pnpm test:db`: 1277 tests, 1243 pass, 29 skipped, the 5 known PowerShell-wrapper failures.

Review 2 (1 Low, 2 nits) fixed the same day: the server sets spec-cases-v1's pass bar itself (all five held-out programs, 1/1) and the gate refuses any row with a lower bar; the instructions label is `spec-draft-v2`; each case also carries a hash of the programs', grader's and case readers' source, held by a test. Checks: typecheck, format check, the spec draft tests and full `pnpm test:db`: 1278 tests, 1244 pass, 29 skipped, the 5 known PowerShell-wrapper failures (no UI change, so the browser walk was not re-run). Review 3 (one nit): the fingerprint also covers the spec schema the cases are read into (`specContentSchemaJson`, JSON Schema of `SpecContentSchema`). Checks: typecheck, format check and full `pnpm test:db`: 1278 tests, 1244 pass, 29 skipped, the 5 known PowerShell-wrapper failures.

## November 14 update — file viewers: PDF, Word, Excel, PowerPoint, ZIP and code in colour (ADR-0106, migration 66)

What now works: Sources › Files opens PDFs as pages (zoom, fit width, page jump, selectable text), Word documents as pages in a sandboxed frame (fit width or actual size), spreadsheets as sheets with tabs and Excel-style row and column labels (.xlsx, .xlsm, .xls), PowerPoint files as an outline of each slide's title, text, tables, pictures and speaker notes, and ZIP archives as a list of their files. Code (Python, HTML, SVG, JavaScript, SQL and the rest) shows in colour with line numbers, wrap and copy; JSON and Markdown source too. An SVG is drawn as a picture, with its source one tick away. UTF-16 text files are text. A file can be read across the page with Full width. Uploads classify Word, Excel, PowerPoint and ZIP files from their contents (migration 66 adds the kinds); files uploaded earlier as "other" open by extension. Nothing in a file runs or reaches the network: the libraries are bundled (pdf.js, docx-preview, SheetJS, highlight.js, JSZip; no CDN), PDF scripts are off (links and form fields are drawn but cannot be used), Word pages are cleaned and shown with an empty sandbox and a no-network policy, and the rest render as plain React elements.

Small follow-ups from the live file check: the upload refusal names the size and the 25 MiB limit (also when a proxy turns the refusal into a bare 502); invalid `.json`, and `.svg` or `.html` text that is not SVG or HTML, are flagged as not matching their extension; the duplicate-key console errors came from the autopilot and automation panels listing two identical "Invalid UUID" lines in a workspace with no model or budget yet (those raw lines are no longer shown, and the lists are de-duplicated).

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm build`, `pnpm test:db` on PostgreSQL 16 (1236 tests: 1202 pass, 29 skipped, the 5 known PowerShell-wrapper failures), new tests `web-file-viewers` and new cases in `files-inspect` and `web-transfers`; the browser walk `tracking/evidence/file-viewers/walk.mjs` (throwaway database, ports 5183/4330/4340) uploads 12 generated samples, including a PDF with an OpenAction script, a Word file with an outside link and outside picture, and HTML and SVG with scripts, and opens each: 0 requests outside the studio, 0 dialogs, 0 console errors, no horizontal scroll at 390 px. Not checked: the installed app (WebView2) on Jordan's PC, and real-world Office files beyond the generated samples.

Review 1 fixes (November 15): an SVG picture is a `data:` URL, so opening it in its own tab cannot run it as the studio (it could before, with the API); PDF pages scrolled past free their memory; Office files that would expand past 64 MiB a part or 256 MiB in all are refused before opening; workbooks are read in a worker; the build ships `THIRD_PARTY_LICENSES.txt`; a repeated slide picture counts once and left-out pictures are named; SheetJS is vendored (`apps/web/vendor/`). Checked again: typecheck, format, build, `pnpm test:db` (1238 tests: 1204 pass, 29 skipped, the 5 known PowerShell-wrapper failures), and the walk with 14 samples: the SVG opened as a page has origin `null` and its API call is blocked, a slide picture opened as a page is a PNG, a 137 KB `.pptx` holding a 100 MiB part is refused, an 80-page PDF scrolled to the end keeps 2 canvases, 0 outside requests, 0 dialogs, 0 console errors.

Re-review fixes (November 15): Office files are opened only after every part was inflated once and counted, so a part whose headers understate its size is refused before a viewer inflates it (a 137 KB `.pptx` hiding 100 MiB behind a stated 1,000 bytes is refused); far PDF pages also drop pdf.js's decoded page data; non-ASCII slide picture names count correctly; a ZIP64 archive's total says "at least". Checked: typecheck, format, build, `pnpm test:db` (1241 tests: 1207 pass, 29 skipped, the 5 known PowerShell-wrapper failures), the walk with 15 samples (0 outside requests, 0 dialogs, 0 console errors). Main with #199 merged in.

Review 3 fix (November 15): an Office file whose local headers disagree with its central directory (a part "stored" in one and deflated in the other, which SheetJS would inflate in full) is refused as damaged. Checked: typecheck, format, build, `pnpm test:db` (1242 tests: 1208 pass, 29 skipped, the 5 known PowerShell-wrapper failures), the walk (15 samples; Word, Excel and PowerPoint open, both bombs refused, 0 outside requests, 0 dialogs, 0 console errors).

Review 4 fix (November 15): an Office file whose ZIP end record or central directory can be read more than one way (a second end record hidden in the comment, entry counts that disagree, a directory holding more than its count) is refused as damaged; consistent ZIP64 size fields are accepted. Checked: typecheck, format, build, `pnpm test:db` (1260 tests: 1226 pass, 29 skipped, the 5 known PowerShell-wrapper failures), the walk (15 samples; Word, Excel and PowerPoint open, both bombs refused, 0 outside requests, 0 dialogs, 0 console errors). Main with #202 and #203 merged in.

Review 5 fix (November 15): a part whose local header claims an uncompressed size other than 0 or the real one is refused, since SheetJS allocates that much before reading (a 4.9 KB workbook reached 3.2 GB). Checked: typecheck, format, build, `pnpm test:db` (1284 tests: 1250 pass, 29 skipped, the 5 known PowerShell-wrapper failures), the walk (15 samples; Word, Excel and PowerPoint open, both bombs refused, 0 outside requests, 0 dialogs, 0 console errors). Main with #200 (migration 65) merged in.

Review 6 fix (November 15): SheetJS is given only a fresh stored ZIP rebuilt from the parts the check inflated, so it never reads the original file's ZIP headers (closing the run of parser differentials), and ZIP64 extra fields that are short, repeated or leave a partial field are refused. Checked: typecheck, format, build, `pnpm test:db` (1286 tests: 1252 pass, 29 skipped, the 5 known PowerShell-wrapper failures), the walk (16 samples; Word, Excel (through the re-pack) and PowerPoint open, both bombs and the reviewer-shaped `shortzip64s.xlsx` refused, 0 outside requests, 0 dialogs, 0 console errors).

Review 7 fix (November 15): each sheet is read only as far as it is shown (1,000 rows by 100 columns), so a workbook with one far cell per sheet no longer takes tens of seconds; the re-pack is written into one buffer and handed to the sheet worker without a copy (273 MiB peak for 240 MiB of parts, was about 547 MiB); part names keep their exact bytes. Checked: typecheck, format, build, `pnpm test:db` (1288 tests: 1254 pass, 29 skipped, the 5 known PowerShell-wrapper failures), the walk (16 samples; Word, Excel and PowerPoint open, bombs and `shortzip64s.xlsx` refused, 0 outside requests, 0 dialogs, 0 console errors).

Review 8 nits (November 15): all part headers are checked before the re-pack buffer is allocated; the cut-sheet note writes "16,384". Checked: typecheck, format, build, `pnpm test:db` (1288 tests: 1254 pass, 29 skipped, the 5 known PowerShell-wrapper failures), the walk (Word, Excel and PowerPoint open; bombs and `shortzip64s.xlsx` refused; 0 outside requests, 0 dialogs, 0 console errors). No further review round.

Open: a walk in the installed app after merge.

## November 14 update — building qualified in the app, per connection (B1; ADR-0105, migration 65)

What now works (schema 65): Models › a connection › **Qualify building** runs three live builds of a frozen in-app benchmark with the model as builder and reviewer, in the background under a lease, in a product store of its own (no catalog run, spec or Gallery entry). Three new frozen versions copy the November 6 tasks exactly, with pass bars the studio checks itself (Jordan's decision): `p15-small-signup-v5` (web), `p14-small-wordtally-v5` and `p14-larger-ledgercheck-v5` (Python, with extended cases on the exported package and a structure check). The owner's start is the one approval for its attempts; every builder and reviewer request is admitted against its attempt (connection, model, build, synthetic data, request limit). The first failed attempt ends it as not qualified; an infrastructure stop or a studio restart voids an attempt, which is replaced once. A qualified, non-fixture record lifts the web "unqualified trial" label for builds on that connection, model and prompt pair, in the app and the CLI; the November 6 pass is imported as history where its connection exists (the dev studio). Build says before a web build whether its package will be qualified. The desktop bundle now ships `web_recipe.py`. Packets for the installed-app ChatGPT connection and the Claude route: `docs/BUILD_QUALIFICATION_PACKETS_2026-11-14.md`.

Checked in the cloud container on a throwaway PostgreSQL 16 database: `pnpm typecheck`, `pnpm format:check`, the new `tests/src/recipe-qualification.test.ts` (10: freezes intact and equal to their sources, scorer hash, structure bar, which records lift the label, start refused before both roles qualify, a web qualification to qualified in 6 requests with every request bound to its attempt and build and no catalog run, per-attempt admission negatives and the request limit, Stop, a Python qualification ending not qualified after one failed attempt, the larger one with 21 of 21 extended cases and the structure bar, lost-lease replacement and a second loss stopping it, a blocking reviewer failing the attempt) and `tests/src/web-build-qualification.test.ts` (3). Full `pnpm test:db` with main (#198) merged: 1240 tests, 1206 pass, 29 skipped, the 5 known PowerShell-wrapper failures. A browser walk of Qualify building (`tracking/evidence/recipe-qualification-ui/`, fixture): 5 of 5 steps, 0 axe violations in the section, no sideways scroll at 390 px. The runner tests use the test-double executor: not isolation evidence. Not run: any live qualification (each needs Jordan's typed OK).

Review 1 of #200 (1 M, 4 L, 3 nits; `/mnt/project-files/reviews/PR200_BUILD_QUALIFICATION_REVIEW_2026-11-15.md`) fixed on November 15: a request with an unknown outcome, a full daily cap or a stuck request now stops a qualification as stopped before an attempt starts (never a model failure), another running request makes it wait, Start is refused while an outcome is unknown; role-caused stops fail the attempt; the larger benchmark's structure bar follows the v4 `ast` rule; the v5 freezes are re-cut; Stop needs no version and its wording is exact; stray `__pycache__`/dotfiles no longer block a benchmark. Checked: typecheck, format, `recipe-qualification.test.ts` 14/14, freezes intact, full `pnpm test:db` (see the PR). Open: re-review in a separate thread; live packets need Jordan's typed OK.

Re-review of #200 (3 L, 5 nits; `/mnt/project-files/reviews/PR200_BUILD_QUALIFICATION_REREVIEW_2026-11-15.md`) fixed on November 15: refusals are classified by code (input cap and the attempt's own limit fail, the rest is infrastructure), a refused model fails on both routes, a role request waits up to 4 minutes for another request on the connection, a module that can't be read as Python fails the structure bar, a lost sign-in stops a run before an attempt; v5 freezes re-cut again (scorer `recipe-scorer/3`). Checked: typecheck, format, `recipe-qualification.test.ts` 17/17, `web-build-qualification` 3/3, freezes intact, full `pnpm test:db` (see the PR).

Third review of #200 (1 L, 3 nits) fixed on November 15: the input cap is recorded at Start and must fit the first builder request; an input-cap refusal before the roles wrote, or after the cap was lowered, is infrastructure; the structure bar catches a trailing continuation; the ChatGPT model refusal path is tested end to end; v5 re-cut again (`recipe-scorer/4`). Checked: typecheck, format, `recipe-qualification.test.ts` 20/20, `web-build-qualification` 3/3, freezes intact, full `pnpm test:db` (see the PR).

Review 4 of #200 (1 L, 2 nits) fixed on November 15: a trailing backslash is judged as Python judges it, the record and app show the input cap a result ran under, and a lowered-cap stop names the minimum Start accepts; v5 re-cut again. Checked: typecheck, format, `recipe-qualification.test.ts` 20/20, `web-build-qualification` 3/3, freezes intact, full `pnpm test:db` (see the PR).

## November 14 update — B3: Build page timeline, results and the repair benchmark (no migration or ADR)

What now works: each task's newest build on Build shows a live line and its steps by round (approval, builder, reviewer, test N of M, repair round N of M), a plain reason with one next step when it stops, "Why did it fail?" with the failing visible cases' input, expected and printed output (hidden cases named by their check only) and the reviewer's findings, and on a verified build what you got, what was and was not tested, and how to run it on Windows and macOS/Linux. The server reads this from the build folder's existing files (`packages/executor/src/build-progress.ts`). Fixed: static web builds started from Build were refused ("cases: Too small") because the app sent no browser cases. New frozen benchmark `p14-repair-v1` (`config/repo-benchmarks/repair-v1/`).

Checked in the cloud container: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 (1235 tests after review 1: 1201 pass, 29 skipped, the 5 PowerShell-wrapper failures that always fail in the cloud), the new `tests/src/build-progress.test.ts` (a repair round through the studio route with a python3 test double: first draft fails 2 cases, repair round verifies; the web build start fails on main), the repair benchmark tests (reference 32/32, 11 mistakes caught), a UI walk with screenshots and axe-core (0 violations at 1440 and 390 px), and both exported packages started outside the studio with their own startup command (10/10 each). Evidence: `tracking/evidence/b3-build-page/`.

Live (Jordan's PC, November 14 Eastern; records in `tracking/evidence/p14-benchmarks/RESULTS_REPAIR_V1_2026-11-14.json`): `p14-repair-v1` passed 3 of 3 on the dev studio running this branch, 6 plan requests, $0, and no attempt needed a repair, so a live repair round was not observed (decision D: that is the result; the repair path is proven with a test double only). The Build page's Windows run steps worked on Windows PowerShell 5.1; a piping caveat found there is now in the steps. Review 1 (1 M, 4 L, 3 nits) fixed except L-3, which belongs to whichever of #200 and #203 merges second. Not done: the desktop preview look on Jordan's PC.

## November 14 update — ChatGPT plan per-run cap default 30 and the held web-claims next step (PR #199)

What now works (no migration, no ADR; owner decision in `tracking/DECISIONS.md`): a new ChatGPT plan connection proposes 30 requests per run instead of 10, enough for a whole autopilot run (at least 13, up to about 27 with Hands-off). The Claude Code connection stays at 10. When an autopilot stops because its web search's quote-checked claims wait for a person, its next step points to Discover › Search the web and How much is automated. It offers “Accept quote-checked web claims” below only when that button is shown, and says Continue accepts them when the owner has already turned the setting on. The Evidence approval text says these claims wait unless that setting is on.

Found on the November 14 live rerun on the dev studio (schema 63, findings `/mnt/project-files/reviews/LIVE_AUTOPILOT_RERUN_SCHEMA63_2026-11-14.md`). Not fixed here; PR #202 fixes them: discovery refuses an "evidence packet too large" in a busy workspace (follow-up 8), Allow at a re-stopped held-claims step searches again (follow-up 10), and calls set aside for a locally refused step are not given back (follow-up 9).

Checked: `pnpm typecheck`, `pnpm format:check`, two new tests in `web-caps-form.test.ts` (the 30/10 defaults in config and the Models page, and the held-claims text cases). Full `pnpm test:db` in the cloud on PostgreSQL 16 with main 9f162d1 merged: 1229 tests, 1195 pass, 29 skipped, the 5 known PowerShell-wrapper failures. After re-review 2's nit (the setting state in the held-claims text), the web-caps-form tests pass (13 of 13).

## November 14 update — autopilot fixes from the live rerun on schema 63

What now works (no migration): a discovery packet gives its catalog of recorded problems, ideas and options only the room the brief and claims leave (newest first) and counts what it left out (`catalog_beyond_limit`), so a used workspace no longer refuses a two-claim brief as "too large for one model message". After a web search's claims wait for a person, Continue with none added stops again without setting calls aside and keeps the search on the step, and a later Allow accepts that search's claims instead of searching again. A step refused before it sent anything gives back the calls it set aside. A claims_held stop points to Discover › Search the web, and Continue says it stops again with none added. Evidence of the live run: `tracking/evidence/p13-autopilot-rerun-schema63-2026-11-14/` on the dev studio (not committed).

Checked: `pnpm build:code`, the web typecheck, Prettier on the changed files, and the discovery, exploration, web-discovery, workflow, routing and autopilot tests on PostgreSQL (throwaway database); the three new or changed tests fail on the code before the fix. Review 1 (6 Low, 4 nits) fixed: Continue's wording says it stops again only while claims still wait (L-2); the duplicate check reads every fetched record and the discovery's explanation says how many the designers did not see (L-3); `cutText` instead of `.slice` (L-4); calls go back only when the start call itself threw (L-5); a retry test (L-6); catalog entries are cut to 160/200 before any is left out (N-2). Full `pnpm test:db` on PostgreSQL 18 (Windows, throwaway database): 1234 tests, 1194 pass, 36 skipped, 4 fail: the known Windows ones (runbook CRLF output, two `web-recipe` cases) and `tester-accounts` with "Connection terminated unexpectedly", which passes on its own (2/2); `test:dev-safety` 22/22. Re-review (2 Low, 4 nits) fixed: every string cut in the autopilot runner uses `cutText`, so a step note with an emoji at the cut stores (L-1); a start counts as refused only when it threw a `ContractError` (L-2); the left-out note says "recorded … left out of what the designers saw" (N-1), the explanation is cut to leave the note room (N-2), the full catalog is always kept for the duplicate check (N-3), and a store test covers the wiring (N-4). Full `pnpm test:db` with another thread's dev studio on 5173/4310/4320: 1237 tests, 1195 pass, 36 skipped, 6 fail: the 3 known Windows ones, the 2 `studio-service` tests that need those ports, and `tester-accounts` (an `uncaughtException` from `drainOutbox` after the pool closed; flaky, passed alone in the earlier run); `test:dev-safety` 22/22. Third review (2 nits) fixed: a start that threw counts as sending nothing only when its idempotency receipt does not exist (`Store.commandCommitted`), so an error after the commit, even a refusal, keeps the calls set aside (N-1); `withNote` has a unit test (N-2). Full `pnpm test:db` again (same conditions): 1239 tests, 1197 pass, 36 skipped, the same 6 failures; `test:dev-safety` 22/22. Not checked: a new live run.

## November 14 update — UX pass P-2 (Path branches) and P-5 (draft the missing sections) (ADR-0101, migration 64)

What now works: after a selection, Projects › Path follows the choice. A non-code choice goes to Proposal and Review and finishes when the proposal's current version is complete and reviewed as ready; a selection that advanced nothing ends at Selection; software goes on to Spec, Freeze, Humility review, Build, Package and Try. The overview reports selections and the newest route, shown on Monitor › Overview. On Proposals, the owner can press **Draft the missing sections** on a saved proposal: the chat model drafts the unknown plan sections, each draft shows under its section as a model draft, and a person uses or dismisses each one; a saved section that came from a draft carries the model's name in the page, preview and export. Unsupported facts stay "Unknown yet".

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on PostgreSQL 16 (1204 tests: 1170 pass, 29 skipped, the 5 known PowerShell-wrapper failures), new tests `proposal-section-drafts` (overview route and proposal progress; owner, chat and records rules; version and section checks; replay; marks checked by the studio; export labels; audit without words; settle-once; redaction) and `web-proposal-drafts`, plus new Path cases in `web-next-step`. Browser walk `tracking/evidence/p2-p5-path-proposals/walk.mjs` with a fake `claude`. No live model call.

After #193 merged: an owner autopilot setting, **Draft a proposal's missing sections** (off by default, part of Hands-off), makes an autopilot's proposal step ask for the drafts too; they wait for a person, and a refusal only shows in the step's note (tests in `autopilot.test.ts`).

Review 1 (1 M, 4 L, 6 nits; `/mnt/project-files/reviews/PR198_PATH_PROPOSALS_REVIEW_1_2026-11-14.md`) fixed: a draft a stopped studio left pending is closed on read, so the button is never held (and loses its words if the proposal was redacted); the autopilot's draft request is one of its own calls and Stop does not wait for it; a draft already on its way is not reported as failed; the settings card names the Hands-off switch that is not on yet; the page shows "and edited" as you type; one shared helper settles chat fills and drafts. Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on PostgreSQL 16 (1208 tests: 1174 pass, 29 skipped, the 5 known PowerShell-wrapper failures) and the browser walk.

Open: re-review in a separate thread.

## November 14 update — final UX pass: shell and wording (P-8, P-9, P-14, P-15, Budgets folds; ADR-0104)

What now works (no migration): the Standard view shows amounts in cents with the exact value on click, tap or keyboard (`<0.01` for a charge below a cent), and the exact maximum wherever spending is authorized; Advanced shows every amount exactly, and storage and enforcement stay exact. Standard reads history lines, action types and stored codes in page words and leaves out ids, hashes, event numbers and first versions; Advanced keeps them. A discovered problem whose brief repeats it is titled once (N-2), and the autopilot's tie stop names at most three options (N-3). Sources with no run puts "register a run" before Fetch, says why Fetch is off and links to Search the web (P-14). Every page shows guidance in the Next banner (P-15). Budgets folds pricing snapshots (once pricing exists) and the fixture call in Standard. Details: `tracking/evidence/ux-shell-wording/README.md`.

Checked in the cloud container on a throwaway studio and database: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on PostgreSQL 16 before merging main (1181 tests: 1147 pass, 29 skipped, the 5 known PowerShell-wrapper failures), and after merging #193 the web and autopilot tests (all pass); the walk (`tracking/evidence/ux-shell-wording/walk.mjs`, 21 checks pass); `scripts/ux-sweep.mjs` over all 156 shots (0 axe violations, 0 console errors, 0 failed requests, no sideways scroll; the only small targets were the inline amount buttons, which 2.5.8 exempts as targets in a sentence, and the sweep now skips them like inline links: 0 in a re-run at 1440 px). Not covered: real (non-fixture) amounts and API-cost lines, which need a live connection.

Review 1 of #197 (5 Low, 8 nits) fixed: the Budgets pricing fold now starts closed; ids left in Standard (approval card run and evidence, Overview approvals and failures, Budgets card run, Usage runs, Funding allocations, run fallbacks, and the places the review listed besides) give way to names or are left out; Recent calls, approval questions and worker lease lines read in words; what is left or available rounds down; the Sources link lands on Search the web; and the eight wording and code nits. Re-checked: typecheck, format, web tests, the walk (24 checks, now asserting the fold is closed and the link's focus), the Standard text dump with a pending approval in place (0 id lines), and the 156-shot sweep (clean). Review 2 (1 Low, 5 nits) fixed: the last ids and hashes in Standard (Try, Devices, Build reasons, Runs card, Marketing, name-missing fallbacks), history amounts with their own unit, approval questions in words, `plainText` limited to known codes, and "Human-in-the-loop run"; the Standard text dump after building and packaging an artifact shows 0 id or hash lines outside Sources › Library. Review 3 (2 Low, 3 nits) fixed: the routine approval summary states its maximum exactly in dollars (shared contracts function, so page and server change together), Assess's "Why these ratings" keeps ids for Advanced, build stops read in words for every admission outcome, and workflow role names are a typed table.

## November 14 update — final UX pass P-6, P-7 and the Runs/Library move (ADR-0103)

What now works (web only, no migration): Discover opens one start panel at a time (Explore for me, Search the web, Discover from claims, Run it for me, How much is automated; Start with a theme in Advanced), keeping each closed panel's fields and polls; links into a closed panel open it. Starting a discovery stays on Discover, which lists each discovery's progress in plain words with its next step (Open in Decide, Open Approvals, Search the web, Sources and claims) and Pause, Resume and Cancel; Decide shows the ones running and refreshes its problems when one finishes. Standard no longer lists Monitor › Runs or Sources › Library (their addresses still open), and Runs links show only in Advanced. The autopilot summary no longer has blank gaps (N-14). Discover in Standard at 1440 px is 1,389 to 3,251 px tall depending on the open panel (7,146 px before).

Review 1 fixes (ADR-0103 amendment): a live discovery is always listed, ahead of finished ones; Pause, Resume and Cancel show to the owner only; the sidebar's Now list opens Discover or Decide for discovery, exploration and assessment work in Standard (the sidebar item now carries the workflow's role); a pause during a running step reads "Pausing"; the list sits below the start choices with finished lines folded (choices start at 576 px on a 390×844 screen); Decide's Search the web opens the web panel; one screen-reader status line; page-specific heading ids. Re-review fixes: a running assessment in the sidebar opens Decide on its own problem (sidebar items carry the workflow's subject), a discovery there scrolls to its line, "Pausing" no longer says Needs you, and the theme button says plainly that it switches the app to Advanced on all the person's devices. `pnpm test:db` after the re-review fixes: 1202 tests, 1168 pass, 29 skipped, the 5 known PowerShell-wrapper failures.

Checked: a browser walk on a throwaway studio (fixture, ports 5183/4330/4340, its own database): start a discovery from claims, watch it run and finish on Discover, every panel switch, the progress list's Search the web opening a closed panel, Advanced (theme draft, Runs and Library tabs, Run details), and axe-core WCAG 2.2 A/AA (0 violations) with no sideways scroll at 1440 and 390 px; `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on PostgreSQL 16 (1179 tests: 1145 pass, 29 skipped, the 5 known PowerShell-wrapper failures).

## November 14 update — final UX pass P-3 (approve in place) and P-4 (one-step gate confirmation) (ADR-0102)

What now works (no migration): Decide lists first which options can advance now, once ethics and access are confirmed, or not even then (with the other reasons as text). The owner confirms ethics and access for the options they tick in one step, with one shared reason per gate and an optional reason of an option's own; each confirmation records the reason that applied and whether it was shared or the option's own. When the owner's own selection, spec freeze or build stops for their approval, they approve it on the same page (same decision record and route as Approvals); Decide and Freeze then go ahead without another press. Decide's assumptions and selection history fold under one line each in Standard (section 6).

Checked: `pnpm typecheck`, `pnpm format:check`, the new DB test (`team-gates.test.ts`, all-or-nothing, reasons per option and gate, audit payload) and web tests (`web-gate-batch.test.ts`), UI walks on a throwaway database (reviewer ports): 10 gate confirmations in one step with one own reason, a selection approved in place without leaving Decide, 390 px axe clean (`tracking/evidence/p3-p4-decide-approvals/`). Full `pnpm test:db` on PostgreSQL 16 with main (#193) merged in: 1201 tests, 1167 pass, 29 skipped, the 5 known PowerShell-wrapper failures. Not covered: the build path in a browser (the inline approval there is the same component, found from the build's stop reason).

Review 1 fixes (1 M, 5 L, 6 nits; `/mnt/project-files/reviews/PR195_DECIDE_APPROVALS_REVIEW_1_2026-11-14.md`): only the requester's own approval is offered in place; options with a gate that cannot be cleared here are not pre-ticked and say why; the resend buttons stay and the approval reloads on return; the inline approval asks "worth asking?" and shows Uncertainty and If wrong; an HTTP test for both routes; the gate form sits above the alternatives heading; wording, kept own reasons after a reload, one shared reason rule, the live region, and the walks rerun on schema 63. Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1202 tests: 1168 pass, 29 skipped, the 5 known PowerShell-wrapper failures).

Re-review 2 fixes (2 L, 3 nits): the in-place approval refreshes quietly when the window regains focus and after a failed approve, so a failed refresh keeps the form and shows the usual "may be out of date" note; Build's text says "Press Start build above to build again." (the ADR too); the retry buttons read "Submit again" and "Freeze again" when nothing was approved (rejected, someone else's request, or the approval could not be read); README wording and spacing under the approval. Both walks rerun (`walk-approve.cjs` now waits for the Decide form). Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1202 tests: 1168 pass, 29 skipped, the 5 known PowerShell-wrapper failures).

## November 14 update — more automation for the autopilot (ADR-0100, migration 63)

Jordan's November 14 asks: an opt-in way for the autopilot to go on by itself at stops, automatic evidence gathering and claim linking when evidence is thin, a hands-off mode that recovers from most stops, and a clear next step whenever automation waits. Plan with the full stop map (23 stops, 6 that stay hard stops): `docs/AUTOPILOT_MORE_AUTOMATION_PLAN_2026-11-14.md`.

What now works (schema 63):

- **When the autopilot would stop** under How much is automated: the owner's per-workspace autopilot settings (gather evidence with up to 3 extra web searches, choose with unknown ratings by the worst case, break ties by a fixed order, keep the leader of a close ranking, try the next candidate, retry a failed step up to 2 times, and, per Jordan's decision, choose when only the model cleared ethics). All off by default; **Turn on Hands-off** turns on every one except the ethics switch. Versioned, owner only, audited.
- Every stop now records its kind. A stopped card offers **Allow “…” and continue** when a setting covers that kind of stop: one request turns that setting on and continues, refused if either changed since it was read. The read lists the other next steps for each kind of stop, and **Start a new autopilot** when it cannot continue.
- Thin evidence: the autopilot links suggested claims (up to 3 per problem or option, as the Autopilot actor, marked suggested), searches the web on a plan connection (public data only, inside the run's approvals and the autopilot's call limit), and explores, assesses or chooses again, in bounded rounds. With the setting on, the claims a discovery proposal cited are linked to its option.
- An ethics gate only the model cleared: with the owner's setting on, the autopilot chooses it, and the selection, proposal and audit entry say “Ethics checked by the model only: look at it.”
- Each fallback is recorded on its step with the setting and settings version that allowed it.
- Fixes from the November 14 live runs: the autopilot sizes child work to the plan connection's per-run request cap and what the run has already used (K-9), with a clear message; "Assessment/Exploration/Discovery can't start on this connection now" replaces "route is not ready"; Automate the rest can start on a new run made for it.

Checked in the cloud container on PostgreSQL 16: `pnpm typecheck`, `pnpm format:check`, `pnpm test` with the database (1178 tests: 1144 pass, 29 skipped, the 5 known PowerShell-wrapper failures) and `pnpm test:dev-safety` (19 pass, 3 skipped). Nine new ADR-0100 tests in `tests/src/autopilot.test.ts`. Browser walk on a throwaway database: [evidence](evidence/autopilot-settings/README.md). No live run and no model call (a live run on the dev studio needs Jordan's typed OK and the dev studio upgraded to schema 63).

P-11 and P-12 (Jordan's UX decisions, added before review): routine approvals made with an autopilot end when it finishes, fails or is cancelled, and stay while it waits for a person; approvals the run already had keep their terms. Quote-checked web claims an autopilot finds wait for a person unless the owner turns on **Accept quote-checked web claims** (off by default, not part of Hands-off); the autopilot stops for them with Allow and continue, and each one it accepts is labelled “Accepted by autopilot · quote check only” in packets, Decide and proposal references. Three new tests (both store rules mutation-checked). Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test` with the database (1181 tests: 1147 pass, 29 skipped, the 5 known PowerShell-wrapper failures).

Review 1 fixes (no High; M-1, L-1 to L-8 and the eight nits, all fixed; ADR-0100 amendment). Six new tests (M-1, L-2, L-3, L-4, L-7 in `autopilot.test.ts`; the L-6 stamp in the P-12 store test, mutation-checked); the L-5 linking test updated. Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test` with the database (1186 tests: 1152 pass, 29 skipped, the 5 known PowerShell-wrapper failures), and the walk again on a fresh throwaway database.

Re-review 2 fixes (two Lows, six nits, all fixed; ADR-0100 amendment): Allow and continue is offered only when it changes a setting, and a stop the autopilot can no longer get past ends it and its approvals; the start check adds up each step's need from the config (5 types + research on 10 requests is refused); connection-setup refusals come first; the room check runs inside the idempotent start; workflows an autopilot starts are stamped. New tests for L-1, L-2, N-1, N-2, N-4 and N-5. Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test` with the database (1190 tests: 1156 pass, 29 skipped, the 5 known PowerShell-wrapper failures).

Limits: web search for evidence runs only on a ChatGPT plan connection; the fixture's identical ratings cannot show a tie broken; Whole process still stops a software option at the spec.

## November 14 update — final UX pass P-1 (build after approval) and P-10 (build run default)

What now works (no migration or ADR): a build whose acceptance cases the worker could not run (no WSL2, a lost run, cleanup pending) stops at once with the worker's reason and keeps its candidate, instead of spending its repair rounds on the same patch and stopping with "Patch changes nothing". Building again (after a new approval) carries on from that kept candidate: when the builder submits the candidate's own content, the candidate is reviewed and tested afresh. Build's Start build form opens on the run the spec was frozen in. The P-1 finding's guess (retrying from `task.head`) was not the cause; see `tracking/evidence/p1-build-retry/README.md`.

Checked: the UI walk through Build on a throwaway studio with the test-double worker (start, approve, start again, Package, Try; and the worker-blocked path to Try), the 390 px Build check (one serious target-size on the fresh state on this branch alone, fixed by PR #192's text-button size; 0 with #192 merged), `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on PostgreSQL 16 (1173 tests: 1139 pass, 29 skipped, the 5 known PowerShell-wrapper failures). Not covered: the real WSL2 worker (the live walk on Jordan's PC).

Review 1 fixes: a worker-blocked stop no longer shows the "app closed… Recover" notice (whole-word match); a run left needing cleanup says to Recover first and shows Recover; only the verified build offers "Packaged: open it under Try"; Start build no longer labels runs "no model grant" or prefers a granted run (outdated since ADR-0054: the build's one approval admits its plan requests; re-review L-1); the unfinished case is recorded in the build folder. Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1174 tests: 1140 pass, 29 skipped, the 5 known PowerShell-wrapper failures), and the blocked-worker UI walk to Try.

## November 14 update — final UX pass, fixture part (PR #192)

Web-only polish from the pass (see `docs/FINAL_UX_PASS_FINDINGS_2026-11-14.md`): autopilot stop guidance, banner wording, Back to top, accessibility sizes and alignment, wording nits. `scripts/ux-sweep.mjs` added (axe-core dev dependency). Not changed: server, contracts, migrations. Open: proposals P-1..P-15 for Jordan, including the P-1 build-retry bug.

## November 12 update — full codebase audit and its fixes (L-1, L-2, N-1..N-7)

Audit of main `abf4d77` (schema 62): [report](../docs/FULL_AUDIT_2026-11-12.md). No High or Medium; 3 Lows, 7 nits. Fixed here (no migration or ADR): a failed background refresh keeps what a panel shows and says so (`useLoad` `stale`, shown by `Status`), so the Autopilot, Automation levels and Build panels keep polling after one dropped request; those panels and the Gallery terminal list poll only while their page is shown and the window is visible (`usePoll`); one shared end-time helper (`apps/web/src/end-time.ts`); Automate selection no longer skips a problem whose newest assessment was cancelled or failed; a failed browser launch can no longer end the API on Windows or macOS; the Codex pin is checked against the install script by a test; unused exports, the stray `t17-test.log` and the one clippy warning are gone. Review 1 fixes (2 Lows, 5 nits; `/mnt/project-files/reviews/PR191_REVIEW_2026-11-12.md`): every `useLoad` view now shows a failed refresh (`Status` `stale` or `StaleNote`; a test scans the pages), the live assessment, exploration and Monitor views poll with `usePoll`, Autopilot unticks its confirmation when a summary changes, the end time is read again on return only once it is close or past, and a refresh that lands with new dependencies is a full load. Re-review nits (4): an end time not yet confirmed counts from when the form is shown again (a confirmed one is read again only once it is close or past), a full load after the dependencies change shows Loading, and an automation test reads its end time once. Left for the final UX pass: L-3, the refresh of `docs/CURRENT_STATUS.md`, the README boundary paragraph and the product guide.

Checked in the cloud container: `pnpm typecheck`, `pnpm format:check`, `cargo clippy --target x86_64-pc-windows-gnu` for the desktop crate (clean), `pnpm test:db` on PostgreSQL 16 (1165 tests: 1131 pass, 29 skipped, the 5 known PowerShell-wrapper failures) and `pnpm test:dev-safety`. The N-7 and L-1 tests were mutation-checked (each fails with its fix removed). No browser walk and no model call.

## November 12 update — PR #150 review nits N-1..N-3

What now works (no migration or ADR): the web qualification test finds its own record by recipe, benchmark, connection, model and both prompt hashes instead of pinning one record and today's prompt hashes, so a later prompt or benchmark bump, a requalification with new prompts, or another route's or model's record no longer turns it red (the app already ignores a stale record; the test now checks that too). The P15 results file records the SHA-256 and size of all 40 per-attempt files it was copied from (`source_files`, hashed read-only on Jordan's PC on November 12; each `package.tar` hash equals the recorded one, and the test checks that). `docs/STATIC_WEB_RECIPE.md` gives the real build-time range, 64.8 to 67.6 s.

Checked: `pnpm typecheck`, `pnpm format:check`, `node scripts/p15-web-benchmark.mjs verify` (ok), the changed test, and two mutation checks (a wrong `package.tar` hash fails it; an extra record for another benchmark and connection does not). `pnpm test:db` on a throwaway PostgreSQL 16: 1146 tests, 1112 pass, 29 skipped, 5 fail (the known PowerShell-wrapper tests; no pwsh in the cloud container).

Review 1 fixes (2 Lows, 2 nits): the test matches the record on all six fields, so a requalification with new prompts or another model's record on the same connection stays green; the count is 40 files, not 41; the freeze check reads the results file's own benchmark folder; the note says intent.json and the screenshots are not among the hashed files (hashing intent.json needs read access to the p15 worktree's `.creator` folder, which was not granted).

## November 12 update — P33 automation levels for a project (ADR-0099, migration 62)

Walk item 22, Decision B1. What now works (schema 62): Discover has **How much is automated** under Run it for me. For an active supervised or human-in-the-loop run the owner chooses a level and confirms its summary and the run's routine approvals (new, widened, or already covering) in one tick. **Automate selection** is a standing level on the run: each time an assessment on that run finishes, the studio starts a selection-only P13 autopilot for that problem, which chooses by the fixed rule and writes a proposal for a non-code option or stops for a person (a tie, unknown or unstable scores, a gate, ethics cleared only on the model's word, a software option). **Automate the rest** starts an autopilot at assessment or selection of a recorded problem on the running project. **Whole process** is Run it for me on a new run. **Set back to Manual** stops the level and its running autopilot. The level stops itself when its owner, run or routine approvals no longer allow it, or its end time passes. Autopilot cards say which level started them.

Checked in the cloud container on PostgreSQL 16: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1127 tests: 1093 pass, 29 skipped, the 5 known PowerShell-wrapper failures) and `pnpm test:dev-safety` (19 pass, 3 skipped). Browser walk on a throwaway database: [evidence](evidence/p33-automation-levels/README.md). New tests `tests/src/automation.test.ts` (6): presets and stages per level; policy covering and widening; an assessment on the run starts exactly one selection autopilot recorded with the level and assessment, under the Autopilot actor, none for an assessment before the level or after Manual; refusals (no or uncovering approvals, data class, end time past the approvals, changed summary, non-owner, twice); the level stops itself after the approvals are revoked and when its end time passes, and leaves an autopilot's own assessment to that autopilot (mutation-checked: removing that rule fails the test); HTTP set, list and Manual.

Review 1 fixes (November 12): applying a level changes the run's approvals in the same transaction as the level or autopilot, so a refused start changes nothing; an archived problem no longer stalls the level; a policy with too few steps left is offered widened; the status line and audit log name who stopped or started what. Tests now also cover a level that chooses and saves a proposal, and the stop when ethics was cleared only on the model's word (11 automation tests). Rechecked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1138 tests: 1104 pass, 29 skipped, the 5 known PowerShell-wrapper failures), `test:dev-safety` (19 pass), and the browser walk again.

Review 2 fixes (November 12): money the run's approvals have already admitted counts when the panel checks whether they cover a level, and used-up or expired approvals are offered widened instead of blocking; the panel shows Manual (with a note) while a choice Automate selection started is still working after the level was stopped; a start's approvals change now comes after the run's own checks; ADR-0099 notes the stop's lock order.

Review 3 fixes (November 12): when the run's approvals stopped because a person rejected a decision (or a paid call's outcome is unknown), the panel says so and will not widen them, even when they also ran out of steps or time; the owner looks at them under Monitor › Approvals first. The widened label lists every reason. Review 4 nits: an unknown paid outcome now points to reconciling the call under Monitor › Budgets (confirming the approvals again does not clear it), with tests for that and for a rejection with used-up steps. Rechecked after reviews 3 and 4 and merging main with #187 and #189: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1158 tests before the review 4 tests: 1124 pass, 29 skipped, the 5 known PowerShell-wrapper failures).

Limits: up to a minute between an assessment finishing and its choice; one autopilot per run at a time; Whole process still stops a software option at the spec (spec, build, review and QA are a later P13 slice); no live run was made (none needed; a live run on the dev studio needs Jordan's typed OK and the dev studio upgraded to this schema).

## November 12 update — Oversight lock order fixes (ADR-0098)

What now works (no migration): cancelling a run, revoking or revising a grant, revising a routine policy, answering a decision and admitting an action no longer deadlock against each other. Oversight writes lock run, decision, routine policy and grant, in that order, before their first audit append. The scan of other audit appenders found the same pattern in three places, and each now takes its locks first. Routine admission of web discovery claims locks its discovery, grants and sources up front. Cancelling or otherwise changing a workflow locks the workflow's run first, so it cannot deadlock with an answer to the workflow's question. A desktop job lease locks overdue jobs in id order, so two workers leasing at once cannot deadlock.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 (after review 4 and merging main with #189: 1146 tests, 1112 pass, 29 skipped, the 5 PowerShell-wrapper failures that always fail in the cloud). New tests: `tests/src/oversight-lock-order.test.ts` (5), `tests/src/desktop-lock-order.test.ts` (2), plus one each in `workflow.test.ts`, `subscription-workflow.test.ts` and `web-discovery.test.ts`. Each parks two transactions where the old order deadlocked and fails with "deadlock detected" on the old code.

Review 1 (2 Medium, 2 Low, 4 nits) fixed. M-1: the first lease fix deadlocked two workers; expiry now locks in one id-ordered statement. M-2: a workflow cancel against an answer still deadlocked; workflow entry points now lock the run first. L-1: claim sources are locked up front. L-2: the three reorders now have tests. Nits: `lockGrantForWrite` reports the policy row; the lock-waiter helpers moved to `pg-harness.ts`; the ADR names what is defence in depth.

Re-review 2 (2 Medium, 3 nits) fixed: a subscription plan request for a workflow task now locks the run before the workflow (M-1), and pausing or revoking a device locks its jobs in id order (M-2), each with a test that deadlocks without the fix; the ADR and the workflow store's lock-order comment are corrected.

Re-review 3 (1 Medium, 4 Lows, 2 nits, all also on main) fixed. M-1: the outbox relay delivers a decision wake in its own transaction, so it no longer deadlocks with a pause or task commit on another run. L-1: the owner's Add of web claims locks the claims' sources up front. L-2: a route outcome locks its promotion first. L-3: an assessment's options and older scorecards are locked up front by every workflow entry point. L-4: task claiming runs all portfolio gates before leasing. N-1: admission takes the portfolio job fence before expiring decisions. Tests for M-1 and L-1 (and, after review 4, L-2 to L-4).

Review 4 (1 Low, 3 nits) fixed: tests for L-2, L-3 and L-4 from the reviewer's patch (each deadlocks on the old code); the ADR names the real L-2 cycle (two outcomes of one promotion); finishing assessments of one problem take turns on an advisory lock; the options lock uses the primary key.

Limitations: four of the `lockWorkflowRun` call sites (task finish, lease sweep, decision wake, reconcile) are reasoned from the tested cancel path.

Next eligible: unchanged (P33 after P13 merges).

## November 12 update — the last older review items (#128 N-6, #129 N-4, #90 N-4 leftover)

Checked on main 9c6e751: #75 L-1 (stale-prompt rows read "historical pass (older prompt)"), #77 L-1 (`manifestCalls` test) and the first point of #90 N-4 (a failed Revoke or Stop keeps its message) were already fixed. What now works: the Codex plan relay stops the upstream call as soon as Codex disconnects, also while it waits for upstream data (before the headers or during a silent stretch), and records it as `codex_disconnected`; a relay closed by the builder records `relay_closed` instead of `timeout` (#128 N-6 and its note; `packages/executor/src/codex-host.ts`). Monitor › Approvals clears an error from a failed background poll when the next poll works, while an action's error stays (#90 re-review N-4, second point; `apps/web/src/oversight.tsx`). Review fixes (4 nits): a Codex disconnect during admission is noticed too, so nothing is sent upstream (test); the `relay_closed` test has a timeout; `poll-error.mjs` also checks that a refused Revoke keeps its error through a good poll (6/6 PASS); these logs say which point of #90 N-4 each change fixed. #129 N-4: a browser walk checks the owner-action buttons for each member role (owner, editor, viewer) on Models, Budgets, Library, Evidence and Runs, and that the server refuses each hidden action for that role (`tracking/evidence/member-roles/`). No migration, no ADR.

Checked (cloud container, throwaway PostgreSQL 16): `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (after the review fixes 1131 tests: 1097 pass, 29 skipped, 5 fail, all five the known PowerShell-wrapper tests; no pwsh in the container). New tests in `tests/src/codex-host.test.ts`: a disconnect before the upstream headers and during a silent stream each stop the upstream call and settle `codex_disconnected` (both fail with the new close listener removed), and closing the relay settles `relay_closed`. Walks on review ports 5183/4330/4340: `member-roles/walk.mjs` 27/27 PASS, `poll-error.mjs` 3/3 PASS (with the old `oversight.tsx` the error stayed after a good poll). Not independently reviewed yet. Still open from older reviews: PR #150 N-1..N-3.

## November 12 update — the owner's gate checklist (ADR-0097, migration 60)

What now works (schema 60 on this branch; 57–59 and 61 are reserved by other open branches): Settings › Team profile › Gate checklist, where the owner writes up to 12 ethics or access items (or adopts a suggested list); every assessment answers each item pass, fail or unknown with citations and names the capabilities the option needs; a new gate rule "Gates clear when they pass your gate checklist" clears ethics when every ethics item passed and access when every access item passed and the app found every needed capability in the team profile (checked on this computer, or declared when no check can test it). Compare lists the items that did not pass and the needs the app could not confirm, with what to do. A changed checklist marks assessments stale. Assessor prompt `r08-assessor/2.0`; benchmark `assessment-synthetic-v3` (15 cases).

Checked (cloud container, throwaway PostgreSQL 16; with the review 1 and 2 fixes): `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (after merging main with #180, #181, #182, #183, #184 and #186, migrations 55 to 61: 1127 tests, 1093 pass, 29 skipped, 5 fail, all five the known PowerShell-wrapper tests, since there is no pwsh in the container), with new `gate-checklist` tests (admission rules, verified capabilities, the store end to end, the mid-build refusal, and an agent's routine selection stopped on a checklist-cleared ethics gate), a `team-api` HTTP test and a packing test for checklist answer sizes. Remaining: the dev studio needs a v3 requalification after merge (15 plan requests, $0, needs Jordan's OK); notifications beyond Compare are not built.

## November 12 update — P30 copy connections between workspaces (ADR-0095)

Walk item 20. Models and connections › a connection › **Copy to another workspace** (owner of both workspaces) makes a new connection there with the same kind, name and settings (caps, allowed data and tasks). The copy starts not signed in, with no model checks, qualifications, credits statement or accepted caps; the source is unchanged. A ChatGPT sign-in is not shared, because its refresh token rotates (deviation from the plan's suggestion, recorded in ADR-0095). Optionally (opt-in, explained before Copy) the source's Chat answers setting is copied when the target has none. Re-review 2 and 3 fixes: the copy names the Chat answers version its note described and is refused if that changed (the form then re-reads and unticks); the result says whether the copied setting is on; the setting is read without a row lock and before any write, so a copy and a Chat answers save at once cannot deadlock (test). Re-review 4: all of the copy's rows are written before its audit records, so a ticked copy and a Chat answers save in the target cannot deadlock either (test, both with and without a target setting); the concurrency tests wait on reported lock waits, not sleeps. Re-review 5: a Chat answers save checks its version inside the write, so a stale first save (another tab, or racing a copy) is refused instead of overwriting (pre-existing gap in `setChatSettings`; tests). Re-review 6: a model switch writes the Chat answers row before its audit records, so it cannot deadlock against a Chat answers save in the same workspace (pre-existing order in `setModelChoice`; test), and the two-first-saves test now really overlaps the saves. Store `copyPlanConnection`, route `plan-connections/{id}/copy`, web `copy-connection.tsx`. No migration. Tests: `tests/src/copy-connection.test.ts` (DB and route) and `tests/src/web-copy-connection.test.ts`.

## November 12 update — P13 autopilot, slice 1 (ADR-0092, migration 57)

What now works (schema 57; this branch carries #179's migration 56 before it): Discover has **Run it for me (autopilot)**. The owner picks a route (a verified plan model or an API budget), optional web search (ChatGPT plan only), interests, groups, exclusions, evidence roles, a model-call limit and an end time, confirms the autopilot summary and the routine-approval policy built from it, and starts. One durable autopilot then runs research (optional) → Explore for me → brief → discovery → automatic assessment → selection → proposal on the Run, each step through the existing store operation and its checks, with the request and idempotency key stored before sending. It ends with an explicit outcome (proposal, insufficient evidence, no eligible option, needs a person, needs authority, limit reached, failed, cancelled) and a reason. Stop cancels the running child; Continue reruns only the stopped step after the cause is fixed; a studio restart resumes running autopilots without repeating steps. The choice follows a fixed rule (unique, fully scored, stable, gates clear); ties, unknown ratings and blocked gates stop for a person. A software option stops for the person, usually at `select` (choosing it for a build needs their humility review) and otherwise at `spec`. API: `POST runs/{id}/autopilots`, `GET autopilots[?run=]`, `GET autopilots/{id}`, `POST autopilots/{id}/cancel`, `POST autopilots/{id}/continue`.

Checked in the cloud container on PostgreSQL 16: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1053 tests: 1018 pass, 29 skipped, the 5 known PowerShell-wrapper failures, and the schema-version check in `storage.test.ts`, which expected 55; updated to 57 and rerun with the autopilot tests, 21 of 21 pass). New tests: `tests/src/autopilot.test.ts` (13: stage order, child limits, explored pick, choice rule against `checkSelection`, refusal outcomes; full fixture path tie → needs person → a person's scorecards → Continue → proposal admitted as `covered_by_routine_policy`; start refusals; empty workspace; call limit; Stop cancels the child; restart recovery without duplicate workflows; revoked policy; research step with a stub web runner; HTTP routes). Not checked: a live run on a real model (needs Jordan's typed OK), the web panel in a browser.

Limits: in-process runner without a lease (recovered every minute); spec writing, build, review and QA are a later slice; ethics must be cleared by a person (or their confirmation) before the autopilot's own choice is admitted; research step tested with a stub; the panel does not yet offer starting part way.

Review 1 fixes (PR #183, November 12; branch merged with #179's `claude/project-thread-uf8kgy`, migration 56 before 57): the autopilot's records name it, not the owner (H-1), and its choice stops for a person when only the model cleared ethics; a choice made under Decide while it waits is the one Continue goes on with (M-1); options that could be chosen and are not fully scored stop the rule (M-2); Lows and nits per ADR-0092's review amendment. Review 2 fixes: a part-way start keeps a person's earlier choice; tests for the end-time and Stop cancels, recovery and the step cap; nits. Review 3 fixes: a person's choice is carried on only while its scores are current (a start at assessment that rescored stops and asks); the open question is recorded on the step; tests for the 10-call minimum, the Approvals sentence and the end time during waits. Review 4 fixes: the scores check covers every recorded choice, including one that advances nothing; a test for the shortlist-size part. Checked on main with #178, #179, #184 and #186 merged (migrations 55, 56, 57, 58, 59, 61): `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1108 tests: 1074 pass, 29 skipped, only the 5 known PowerShell-wrapper failures); 24 autopilot tests.

## November 12 update — P29 extra requests when the daily cap runs out (ADR-0094)

What now works (migration 59): when a connection's studio daily request cap is used up, the owner can add **20 requests for the next 24 hours**, and again each time it runs out (Jordan's decision of November 11). The top-bar usage button says "· used up", its panel says when the next request is possible and offers **Add 20 requests for 24 hours** with a confirmation, and the connection's card in Models and connections shows the same notice. While an extra is in force both say "Includes 20 extra requests until …; after that the cap is 40 a day again". A refused request has its own code (`daily_cap_reached`), so the P27 fix buttons offer the same press beside the refusal. Admission counts the configured cap plus unexpired extras; the configured cap, accepted caps and recorded usage do not change, so the next window starts at the configured cap. Owner-only, offered only while used up (a second press with room left is refused), bound to the connection version, kept in an append-only table and audited. The provider's own limit stays a notice, and the $20 runtime ceiling is not touched.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 (1045 tests: 1011 pass, 29 skipped, the 5 PowerShell-wrapper failures that always fail in the cloud). New tests in `tests/src/p29-extra-requests.test.ts`: admission counts extras, the fix is offered by code, only the owner can add and only when used up (viewer, editor, stale version, wrong amount and a second press refused), the settings and recorded usage stay, grants are append-only and audited, an expired extra stops counting, and the confirmation words. Not checked: the press in the installed app or dev studio (it needs a used-up connection; Jordan can try it at the next upgrade).

## November 12 update — P28 OpenAI API key in Models and connections (ADR-0093)

What now works (migration 58; with #179 and P31 merged, migrations run 56, 58, 61; P13's 57 still to land): the owner of a real workspace adds, replaces and removes the workspace's own OpenAI API key in Models and connections › Other routes › "Your OpenAI API key". The key is sealed in the studio's protected vault (DPAPI on Windows, purpose `openai-api-key`) and never stored in the database, audit log, a response or a log; only its last four characters are shown. Calls from that workspace then reach the OpenAI route through the broker (API process and standalone worker), still under a grant, a funded budget, pricing and the $20 ceiling; P22's "Test connection" works on it. A studio started with `CREATOR_LIVE_PROVIDER=openai` keeps using its own key, and the panel says so. Fixture workspaces refuse a key. New ChatGPT plan and Claude Code connections now propose a 64,000-character input cap (Jordan, November 11), in the web and in `config/connections/*.json`; existing connections keep theirs.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 in the cloud container (after re-review 3: 1048 tests, 1014 pass, 29 skipped, the same 5 PowerShell-wrapper failures). New tests: `tests/src/workspace-api-key.test.ts` (vault kinds kept apart; environment key wins; a failed unlock is retried; the panel's key check never repeats the key; through the API: malformed, stale and fixture saves store nothing; an editor cannot save or remove; save, a paid check that reaches the loopback server with the saved key, replace (old vault entry gone, next call uses the new key), stale replace and remove refused, remove stops calls; database and audit log hold the last four only). Browser walk on reviewer ports (5183/4330/4340, throwaway DB, file-dev vault): save, saved state, remove confirm, removed; the key is not in the page after saving.

Limitations: the X02 batch adapter still uses only the environment key. Changing only the model needs the key pasted again. Not live-checked: DPAPI sealing of a key and a real Test connection in the installed app need Jordan's typed OK (a paid request, well under one cent, inside the $20 ceiling).

Review 1 (4 Lows, 6 nits) fixed: a saved key the studio cannot open shows as unusable (`saved_unavailable`), a failed file delete is reported and retried, the 64,000 default is pinned by a test, the startup, health and Budgets texts mention saved keys, and Change model re-points a key without pasting it (see ADR-0093 review amendment). Review 2 (2 Lows, 4 nits) fixed: a damaged key file is never quoted in the log, a studio without a key store no longer claims it deleted a file, failed unlocks are retried once a minute, and the health text no longer overclaims (re-review amendment).

Next eligible: P29 (running in parallel), then P30 and P31.

## November 12 update — P31 model help on Chat cards (ADR-0096, migration 61)

What now works: on a draft Chat card the owner can press **Fill in with <model>**; the workspace's chat model proposes text for the card's descriptive questions from the conversation (never a pick, judgment, budget or routine setting), the proposals are recorded with exactly what was sent, and **Use these** saves them as answers the person can change before Send. A finished card offers **Next step** (the Path's next card, or its tab). The Chat discovery card has **Explore for me**, the same component and routes as Discover; "Use this" fills the card from the pick, and an unedited pick starts on its own brief.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 in the cloud container (1045 tests: 1010 pass, 29 skipped, the 5 PowerShell-wrapper failures that need `pwsh`, and the schema pin in `storage.test.ts`, now 61 and passing on rerun). New tests: `tests/src/chat-action-fills.test.ts` (reply parsing, fillable keys per kind, records only when allowed, owner only, chat off, judgment keys refused, version, card unchanged, retry sends once, daily chat limit, settled fills immutable, audit without words, sent card refused, delete with fills, HTTP route) and an Explore pick test in `web-chat-cards.test.ts`. Browser walk on the reviewer ports with a throwaway database (fixture workspace): a budget card sent, **Next step: fetch a page** shown and added; Explore for me opened in a discovery card and started an exploration through Discover's routes (worker off, so it stayed running). Not walked: Fill in with a model (needs a verified plan connection; covered by the fake-`claude` tests).

Limits: an edited pick's own brief is not archived from a card; no live model call was made.

Review 1 fixes (PR #181, 1 Medium, 6 Lows, 6 nits; see the ADR-0096 amendment): a conversation with a fill can be deleted after a restore (migration 61's trigger), a database missing migrations names them, migrations are checked to be in order, the server sets each question's type and saved answer, typed answers are replaced only on a second press, an Explore pick always sets the card's claims and roles. Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1046 tests: 1012 pass, 29 skipped, only the 5 PowerShell-wrapper failures). The restore-order test fails on the old trigger and passes on the new one. The P20 Chat walk (`tracking/evidence/p20-chat-actions/walk.cjs`) passed again on this branch on the reviewer ports with a throwaway database and the worker on: the refused fetch is still refused, held for a decision then answered and sent again, and the stale card refused (409). Explore for me inside a card started and finished an exploration, but the fixture explorer proposed nothing without claims, so "Use this" filling a card is covered by `web-chat-cards.test.ts` only.

Re-review 3's three nits fixed too (ADR-0096 re-review 3 amendment; new test in `web-chat-cards.test.ts`). Re-review 2's four nits fixed (see the ADR-0096 re-review 2 amendment). Checked again: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (1046 tests: 1012 pass, 29 skipped, only the 5 PowerShell-wrapper failures).
After re-review 3: `pnpm test:db` 1047 tests, 1013 pass, 29 skipped, only the 5 PowerShell-wrapper failures.

## November 11 update — assessments read option claims; link claims from the app (ADR-0091)

What now works (no migration; schema 56 with #179 merged): an automatic assessment also reads claims linked to each option and tags them with the option in the packet; without option claims the packet is unchanged, and the R08 prompt is unchanged so assessment qualifications stay valid. Linking or unlinking evidence on the problem or an option marks earlier automatic assessments stale. Before Assess, Decide warns about options with no claim of their own, with **Link claims** (suggested claims that name the option, pre-ticked, plus a filter) and **Find evidence on the web** (opens Search the web filled in). Decide also has **Link claims to this problem** and **Link claims to this option**; Sources › Claims and Library claim pages show what a claim is evidence for, with **Unlink…** (asks for a reason; rows for a problem drafted from the claim have none) and **Link to problem** (the problem or one of its options). Under an option whose score is a range, Decide names the card behind each end and its unknowns, with **fill in the automatic assessment's unknowns**, **fill in your card's unknowns** (when the person's own card sets an end) or **score this option yourself** (when they have no card and no automatic card of this option version exists), or linking evidence and assessing again. Ranges still combine as before (Jordan's choice: keep them honest). Requests are also sized to the connection's answer cap (three option-and-rubric assessments per request at 16,000 characters, four at 20,000 or more), after a live run's part hit 16,005 of 16,000. Merge-review follow-up: the response explanation and gate confirmation build the selection report with the same inputs as Compare and recorded selections (team hash and problem-only claims hash), so a team-profile change makes cards stale there too.

Checked: `pnpm typecheck`, `pnpm format`, `pnpm test:db` on a throwaway PostgreSQL 16 in the cloud container (after re-review 3 fixes and the main merge: 1049 tests, 1015 pass, 29 skipped, and the 5 known PowerShell-wrapper failures, no `pwsh` here; merge-review follow-up #186 with #181 merged: 1066 tests, 1032 pass, 29 skipped, the same 5; `team-gates.test.ts` checks the response explanation, with and without a recorded selection, after a team-profile change), new tests in `assessment-packing.test.ts` (option claims first, tags, coverage, ninth-option claims not counted, small-packet hashes unchanged), `assessment.test.ts` (an option claim read and tagged, staleness, archived option) and `claim-suggest.test.ts` (suggestions on the CSV case in miniature, range ends). Browser walk-through on a fixture workspace: link two suggested claims to an option from the warning, preview tags them, fixture assessment, range explanation, Sources link/unlink, and the Search the web hand-off.

After upgrading, a problem with claims already linked to its options shows its automatic assessments as stale (they did not read those claims); the stale reason says so and to assess again.

Not done: live check on the dev studio (Jordan's CSV problem); the four CSV claims are linked separately on his PC.

## November 11 update — team profile and gate confirmations (ADR-0090, migration 56)

What now works (schema 56): Settings › Team profile, where the owner ticks what the team can run, install and do with data, or runs a built-in check (Python, pip, Java, Node.js, Git, Docker, Jupyter) on the studio's computer; every automatic assessment reads it (assessor `r08-assessor/1.2`), and an assessment goes stale only when the team block it read changes (a re-check that finds the same is a no-op). Compare shows each gate's concerns with who raised them, what to do, and the owner's one-click "Clear: I confirm" with a one-line reason (only once something has assessed the option). The owner chooses who clears gates: you (default), access on the model's reading of the team profile, or both gates on the model's word (Jordan's November 12 decision; such gates are marked "no person looked"). Review 1 fixes (H-1 by Jordan's choice, M-1, L-1 to L-5, N-1 to N-7) are in. Review 2 fixes: the middle choice is labelled as the model's reading of the team profile (an app-verified choice needs part 2), a run's selection stops for a person when the model alone cleared ethics (Jordan's yes), the bundled assessment benchmark is now `assessment-synthetic-v2` with three gate cases, and checks run from a studio-made empty folder.

Checked: see the PR for this branch (`claude/project-thread-uf8kgy`): `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 in the cloud container, with new `team-domain`, `team-gates` and `team-api` tests. Not live-checked: the plan-route assessment needs a new scoring qualification first (the prompt changed), which needs Jordan's typed OK; built-in checks have not run on Windows yet.

## November 11 update — P27 fix it here (ADR-0087)

What now works (no migration; with P12, P34 and P24 merged in, schema 55): where a plan refusal shows, the owner can fix it in place. Discover's setup reasons, Discover › Explore for me, Decide › Automatic assessment, the Chat discovery card and Build offer **Review and accept caps**, **Allow <data class> on this connection** (for example approved private data), **Allow this task** / **Allow and qualify**, and **Qualify now**, next to the existing "Open Models and connections" link. Each one reads the connection again, shows what it will do in the Models page's words (caps line and allowed work, "Will change: …" and whether the caps are accepted again, or the benchmark with its plan request count and pass bar), and only then calls the owner's existing routes. Only the owner sees them. Plan refusals now carry stable codes (`PlanRefusal`: caps not accepted, data class or task not allowed, not qualified, and others) on the connection detail (`refusals`) and on refused route checks and plan requests (`error.reasons`), so the buttons attach by code, not by wording; the refusal sentences are unchanged. A qualify fix runs only a benchmark of the route's own role, so Discover, Explore for me and the Chat card offer Qualify now on the discovery benchmarks the server offers (P34, `GET plan-benchmarks`); Build offers it for the build roles and Decide for the assessment benchmark.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 in the cloud container (after the P24 merge and review 7: 1040 tests, 1006 pass, 29 skipped, the same 5 PowerShell-wrapper failures). New tests: `tests/src/p27-fix-here.test.ts` (codes beside unchanged words, fixes by code with one allow-and-qualify per task, Discover blockers attached by code not wording, benchmark per role, confirmation texts, owner-only rendering), a data-class case in `web-allow-tasks.test.ts`, and the store's coded refusal in `subscription-workflow.test.ts`. Browser walk on the reviewer ports (5183/4330/4340, throwaway database, no sign-in, no model call): Discover's Review and accept caps showed the caps and allowed work and accepted them; picking approved private data offered Allow approved private data, which saved it and re-accepted the caps (version 4, still accepted); Explore for me offered Allow this task for research synthesis and allowed it. The walk found and fixed one bug (the fix read the connection detail with a strict schema). Review fixes (PR #177 review, all findings and nits): Run of a qualification is owner-only on the server (an editor could run one and record its failure before); a started qualification is run on only if it is the same benchmark (by manifest hash), another benchmark blocks the press with a message; several tasks stop at the first that does not pass; a saved change closes the panel even after a later failure; Explore for me counts the newest decided qualification; an unverified model still gets Allow this task; a fixture connection is never offered a qualification. Merged with #175 (P34): discovery's qualify fixes use the server's offers, started by name. Merged with #176 (P24): Allow and qualify posts one qualification queue, which the studio runs while the person may leave the page; while a queue or a Run holds the connection, presses that qualify are disabled, and the server refuses a start by hand while a queue runs. Not checked: Qualify now and Allow and qualify end to end (they run a real qualification: needs a verified model and Jordan's typed OK), the Chat card and Build buttons on screen (checked by type and tests).

## November 11 update — P24 qualify several tasks (ADR-0088)

What now works (migration 55; schema 55): Models and connections › Qualify a model for a task has "Qualify several tasks": checkboxes on the benchmarks that are allowed and not yet qualified for the chosen model, with Qualify selected and Qualify all. The studio runs the queued qualifications one after another in the API process under a database lease, so the page can be left; each finishes and records itself. Each task is started and admitted when its turn comes (same checks as a start by hand, then plan admission per case), a failure or refusal stops the queue and says where, Cancel stops tasks not yet started and lets the running one finish, and a restart resumes the queue without starting any task twice. Progress shows in the section and in Activity. A Run pressed by hand on the connection is refused while its queue runs. Review fixes (PR #176 review M-1, L-1 to L-4, N-1 to N-4): a stopped or cancelled task can be queued again, a runner cannot take its own queue twice, a repeatedly failing queue stops with its reason, a qualified task's re-run is not offered, the server refuses a queue while a Run executes, and the section says how many requests are left today. After merging P12, the queue follows research synthesis's two lanes (locator and web discovery, ADR-0086), and the section warns before Qualify all when its total (up to 45 plan requests for six benchmarks on a fresh connection) is above the connection's daily cap (default 40). After merging P34, the queue keeps each role apart (ADR-0089: the assessor and the discovery skeptic; the locator and web discovery), takes the offered discovery benchmarks by name, and leaves out a task whose other role is started; Qualify all on a fresh connection is then up to 63 plan requests.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 database in the cloud container (1025 tests after the merge with P34 and review 5: 991 pass, 29 skipped, and the same 5 PowerShell-wrapper failures that need `pwsh`). New tests: `tests/src/qualification-queue.test.ts` (PostgreSQL: order and one start per task, stop on failure, cancel mid-queue, crash between two runs with two runners sweeping at once, crash after a start, a task disallowed mid-queue refused at dispatch, caps changed and not re-accepted, queue admission rules, the review fixes, and research synthesis per lane: locator and web discovery queued apart, two web discovery benchmarks of any role version refused together, a web pass refusing only web discovery and a locator pass refusing only the locator; offered discovery benchmarks queued by name, a name not offered refused, and the assessor and discovery skeptic kept apart) and in `web-qualify-form.test.ts` (choices, request body, running and stopped rendering, choices per lane, the note before a queue that needs more than the 24-hour cap, and the discovery choices: queued by name, per role both ways, not offered while another role runs, 63 requests in all). Not checked: a live queue on a real plan connection (needs Jordan's typed OK); a browser walk.

## November 11 update — P34 qualify the discovery roles in the app (ADR-0089)

What now works (no migration of its own; with P12 merged in, schema 54): Models and connections › Qualify a model lists research synthesis, candidate generation and scoring "for discovery" beside the bundled benchmarks, with the same allow / start / started / qualified / failed states. The server picks each one (`GET …/plan-benchmarks`: the newest frozen manifest per discovery task class that passes the discovery role-currency check; today `discovery-research14-v2` and `discovery-semantics-v2`, since `discovery-synthetic-v5` was frozen for the older role 1.3) and loads it itself when the app starts a qualification by name; a name that is not offered is refused, and every existing check still applies. Qualifications carry `admits_discovery`, and the Chat discovery card, Discover, Explore for me and the model switcher now count only discovery-bound qualifications (an assessment scoring pass no longer makes Discover look ready). The "not qualified" texts send people to Qualify a model for the discovery steps.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 database in the cloud container (at the review-fix head: see the PR #175 review fixes paragraph), new `discovery-benchmarks.test.ts` (catalogue covers every discovery folder; offered names pinned; stale v5 and an edited prompt are never offered; start by name on a real connection with fixture mismatch, ADR-0052 held-out binding and duplicate-run refusals), the API route and start by name in `plan-connections-api.test.ts`, and the Qualify list and per-role states in `web-qualify-form.test.ts`. Browser walk on a local dev server with a real-mode workspace (verified access inserted directly, no model call): the list, "not allowed" with Allow this task, and Start then Run offered (screens in `tracking/evidence/p34-discovery-qualify/`). Run was not pressed.

Live (Jordan's typed OKs, dev studio running the P12 checkout at schema 54, $0 on the ChatGPT plan): gpt-6-astra is qualified for all three discovery steps on the benchmarks P34 offers. Research synthesis `discovery-research14-v2` (cc9e4f2a), candidate generation (cab57f95) and discovery scoring (7118b6d9) on `discovery-semantics-v2`: each 2/2 practice and 4/4 held out, 6 plan requests each. On Jordan's say-so the connection now allows all tasks, and its daily request cap went from 40 to 70 (both changes re-accepted). Evidence: `tracking/evidence/p34-live-discovery-qualify-2026-11-11/`. P34's own code has not run live yet: the dev studio database is at schema 54 (P12) and this branch is at 53, so `admits_discovery` shows once P12 and P34 are both in.

Re-review fixes (PR #175 re-review: L-A on this side, N-A, N-B, N-C): `runningFor`, `rowLatest` and `qualificationTask` in `apps/web/src/qualification-role.ts`; a start of one role never runs a running qualification of the other; older-prompt rows say so; the evidence README leads with the current state. M-A and the rest of L-A live in P27 (#177) and were handed over. New tests for all three helpers. Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (see the handoff for counts).

Merged with P12 (#173) on November 11 (see the ADR-0089 P12 merge amendment): one per-role rule for web, assessment and discovery qualifications; P12's separate `web` flag in Qualify a model is replaced by the `web_discovery` role tag. Checked at the merge head `20e036d`: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` 1003 tests: 969 pass, 29 skipped, 5 PowerShell-wrapper failures (no `pwsh` in the cloud container), confirmed by the second re-review. Second re-review nits fixed after it: `forDiscover` removed (no app caller; `isDiscoveryQualified` is the one discovery filter), an older-prompt running row is tagged "another run is started", and the held-out test covers both directions through qualification-linked views.

Review fixes (PR #175 review: M-1, M-2, L-1 and nits N-1, N-2, N-4; N-3 does not reproduce, as a fixture connection lists no benchmark): Qualify and the Qualified tasks list judge each qualification within its own role (`qualification-role.ts`). A failed assessment scoring run no longer withdraws a discovery scoring pass. Rows and outcomes say "scoring job for discovery" and the like. A bundled benchmark's role comes from its checks, so P12's web discovery benchmark is "research synthesis for Search the web" and never borrows a locator pass. A running qualification of the other role is named, with no Start. Checked at the final head: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on PostgreSQL 16 (983 tests: 949 pass, 29 skipped, only the 5 PowerShell-wrapper failures).

## November 11 update — P12 Search the web (ADR-0086, migration 54)

"Search the web" on Discover finds new evidence online through the ChatGPT plan connection's own web search (Jordan's November 11 route: no search or browser API). One search request records its search calls and consulted URLs apart from the model's text; application code chooses pages only from those reported sources; the studio's own guarded fetcher fetches and stores them under the evidence-site policy; a second request reads the stored passages and proposes claims; each quote is checked word for word against the stored passage, and only checked claims can be added (by the owner, or by a routine policy that covers the new `evidence` stage). The owner's start is the one approval for exactly that discovery's two requests and chosen pages. Walkthrough item 15 (page furniture) is fixed: menus, buttons, headers and other furniture are stored as `boilerplate` passages after the page text and never sent to the reader. Bundled benchmark `web-discovery-v2` (13 cases, 7 held out: live-search scout cases and synthetic reading cases; `web-discovery-v1` is kept as the record of the first live run and no longer admits anything); a web qualification admits only web discovery.

Checked in the cloud container on a throwaway PostgreSQL 16: `pnpm typecheck` parts (`tsc -b`, web `tsc --noEmit`), `pnpm format:check`, the full `tests/dist` suite (918 pass; 7 fail: the 5 known PowerShell-wrapper tests, no `pwsh` here, and 2 qualify-form tests that failed only because the benchmark file was generated after that run; they pass now), then the 14 new `web-discovery` tests and 15 affected suites again after the last edits (150 pass, 0 fail). After the PR #173 review fixes: full suite 934 pass, 5 fail (the same PowerShell-wrapper tests). Nothing live was run; Windows-local checks were not run.

Pages stored before schema 54 show the furniture fold only after they are fetched again. Live on the dev studio (2026-11-11, Jordan's typed OK): gpt-6-astra failed `web-discovery-v1` (5/7 held out) and qualified on `web-discovery-v2` (7/7 held out); one discovery proposed 8 checked claims from 5 read pages, all pending Jordan (`tracking/evidence/web-discovery-live-2026-11-11/README.md`). Not yet: the Claude Code route's web search; PDFs; F2 outside web discovery. Reviews 3 and 4 (PR #173, November 11): web-discovery and Discover qualifications are read apart everywhere in the app (`forDiscover`/`forWebDiscovery`; Discover, Explore, the chat card, the model picker, the Models list and Qualify a model), the held-out guard drops a web check's role version from the case key and rechecks every recorded view against the benchmark it showed (so views stored before this change still guard), and model text that is stored is made well formed (no half emoji). Checked in the cloud container: `pnpm typecheck`, `pnpm format:check`, and the full `tests/dist` suite on PostgreSQL 16 (994 tests: 960 pass, 29 skipped, 5 known PowerShell-wrapper failures). If #175 (P34) merges first, follow the reconcile plan in `/mnt/project-files/reviews/PR173_P12_REVIEW4.md`.

## November 11 update — P23 qualify section (ADR-0084)

What now works (no migration; schema stays 53): a second Run of a qualification that is already running is refused by the server ("already running", or "still in flight" from another process), so leaving the page, switching workspaces or a second window can no longer start a second loop or produce "A qualification case is still unresolved." The connection detail says which started qualification is executing, and the Qualify section reads Running… and its locks from that. The section sits right below the approved model check; each benchmark says whether its task is qualified (date and score, with "Start a re-run" and what a re-run does), last failed, already started, or not allowed (with **Allow this task**). Decision A: new ChatGPT connections allow all eight tasks and new Claude Code connections all seven they can take; **Allow all tasks** appears beside Allowed when one is missing, and Change caps has Select all / Deselect all for tasks (data classes unchanged, private data stays opt-in). "Not qualified" messages in Chat, Explore for me and Discover name a task that is not allowed. The ChatGPT Model box shows an example id. Refresh connection status also reloads the Chat answers card when the connection list did not change (gap handed over from P26; walked by the PR #172 review).

Review fixes (PR #172 review: M-1, L-1, L-2 and nits N-1 to N-5, all fixed): refusal texts name Qualify a model only for tasks it has a benchmark for and say plainly that research synthesis and candidate generation can't be qualified in the app yet (P34, planned in PR #174); allow-button errors survive the button; a case of unknown outcome stops the next Run up front; Finish is refused while a Run holds the qualification; shorter qualified tag. New tests: `web-allow-tasks.test.ts` (both request sequences and the refused re-acceptance), the refusal texts and `QUALIFY_IN_APP` against the bundled benchmarks, an unknown-case Run, and Finish refused during a held Run. Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` (963 tests: 929 pass, 29 skipped, the same 5 PowerShell-wrapper failures).

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 database in the cloud container (958 tests: 924 pass, 29 skipped, and the 5 PowerShell-wrapper tests that always fail without `pwsh`; main before this change gave 920 pass with the same 5), including the new concurrency test (two Runs in one process and one from a second store instance; every case sent once). Browser walk on the reviewer ports (5183/4330/4340, throwaway database): a new ChatGPT connection lists all eight tasks; Deselect all plus Summarization showed the "No longer allows …" summary; after accepting, Allow all tasks showed the summary and "accepted again", and saved with the caps still accepted. Not checked: a live qualification (needs a verified model and Jordan's OK); the Claude Code proposal was checked by test, not on screen.

## November 11 update — P25 assessment requests that fit (ADR-0085)

Assessments no longer stop at a fixed 19,000-character packet. Requests are sized to the chosen connection's per-request input cap (counted with the role text, as admission counts it), split down to one option per request when needed, and every request reads the same claims; the preview shows each request's size and how many claims were left out, and offers raising the connection's input cap when evidence is left out or an option alone does not fit. No migration. Checked in the cloud container: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 (962 tests after the review fixes: 928 pass, 29 skipped, 5 fail: the known PowerShell-wrapper tests, no pwsh in the container). Not checked: the Decide screen in a browser, and a live assessment of Jordan's real problem (needs his typed OK; it spends plan requests).

## November 11 update — P26 stale state and small polish

Web only, no migration, no ADR ([fix plan](../docs/FIX_PLAN_INSTALLED_WALK_2026-11-11.md) P26 with the review corrections M-2, M-3 and N-1). Item 9: the Chat answers card reads its connections again after any write in the window (verifying a model is one; its stamp never changed on verification), and an empty Connection or Model field takes the first connection and verified model once one shows, so a save no longer sends no model until Reset fields (`chat-answers-form.ts`). Item 13: every non-quiet write also announces itself when it is sent (`STUDIO_WRITE_STARTED`), and the usage button starts its fast reads on that, so a qualification run's requests show while the run is open, not only after it ends. Items 5 and 14: the Activity and sidebar counts and the Path and Getting started step circles trim their line box to the digits (`text-box: trim-both cap alphabetic`, inside `@supports`) and pad to the same size, so the number sits in the middle. Item 19 moved to P23 (review N-1), so `models.tsx` is untouched. "Refresh connection status" still does not re-read the card when nothing on the connection list changed; verification itself now does, and P23 owns `models.tsx` if a Refresh-driven read is still wanted.

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` on a throwaway PostgreSQL 16 in the cloud container (957 tests: 923 pass, 29 skipped for Windows, WSL2, Codex or pg_dump gates, 5 fail: the PowerShell-wrapper tests that need pwsh, unchanged code), with new tests for the empty-field fill, the card's write listener, and the send-time announcement. Centering was measured with the real stylesheet in Chromium 153 at 125%, 200% and 400% scaling with five fonts (Segoe UI is not available in the container): Path circles went from up to 2 px high to within 0.4 px, counts from up to 1.6 px high to within about 0.5 px. Not yet seen in the installed app.

Review fixes (PR #170 review, two Lows and five nits): the usage watch's 10-minute cap now moves while a write sent from this window is still open and a read shows a plan request running, so a long qualification run stays live to the end (`writeOpen()` in `oversight.tsx`, `watchAfterRead`); the cap is fixed again once the write ends. The Chat answers card re-reads connections after a write only while Models is shown; a hidden page reads on return as before. A saved connection or model the lists no longer offer is replaced by the first one offered (`matchOfferedChoice`), so the form always saves what the select shows. A skipped step's dash keeps the untrimmed layout (back to main's position, within a pixel row). The source-matching tests are labelled as wiring checks; the fix plan now lists item 19 and the Refresh-button reload under P23. Checked again: typecheck, format, `pnpm test:db` (958 tests: 923 pass, 29 skipped, the same 5 pwsh failures, plus one failure of the server-side X03 search acceptance test that this PR does not touch; it passed in the first run and 3 of 3 runs alone), plus a new test for the moving cap.

Re-review nits (RN-1, RN-2): when the saved model is no longer verified, the card says so under Model and names the model a save would use (`savedModelNote`), since chat keeps refusing until the owner saves. A failed background read now shows its own message, cleared by the next successful read, while a refused save or Allow keeps its message until the next action. Checked: typecheck, format, `pnpm test:db` (959 tests: 925 pass, 29 skipped, only the 5 pwsh failures).

## November 11 update — fix plan from the installed-app walk

Docs only: [fix plan](../docs/FIX_PLAN_INSTALLED_WALK_2026-11-11.md) for the 24 walk findings (P23–P33 planned, not started; Jordan decided A (all allowed work on for new connections, plus allow buttons), B (whole-process automation after P13) and the P12 route (model connections own web search) on November 11). Checked: `prettier --check` on the new plan.

## November 11 update — Creator Agent visual assets

On base `e2304be`, the [brand pack](../assets/creator-agent/README.md) (Codex-made, reviewed separately) supplies the Windows icon, browser and touch icons, editable mark, horizontal logos and studio cover. It is stored byte-exact (`-text`) so `SHA256SUMS.txt` stays valid; the pack's ZIP copy is not committed. Wiring: the web favicon, Apple touch icon and the mark at both web brand placements; `icons/icon.ico` for the executable, window and tray; the mark in the desktop status window header; and the NSIS installer and uninstaller icon, header and sidebar images (`tauri.local-bundle.conf.json`). `scripts/brand-derived-assets.ps1` regenerates every app copy; the pack README lists them and `SHA256SUMS.txt` hashes them. The ICO's 256 px frame is stored as PNG (369 KB to 114 KB, all nine frames pixel-identical).

Checked: `pnpm typecheck`, `pnpm format:check`, `pnpm build`, `pnpm test:db` on the throwaway test database (909 pass; 5 Windows-local failures in unchanged code: installed app holding studio ports, CRLF runner output, a `c:` ESM URL) and `bundle:windows`, which built the NSIS setup with the new icon and images. Nothing was installed and the setup was not run, so the installer pages have not been seen on screen.

## Previous sessions

All prior content is preserved byte-for-byte in [the historical record](BUILD_STATUS_HISTORY_2026-11-04.md); hashes
are in [the archive receipt](evidence/codebase-repairs-2026-11-04/document-archives.json).
The [previous section index](BUILD_STATUS_HISTORY_INDEX_2026-11-04.md) retains section names and archived targets without loading the historical narrative at startup.

## November 4 top section (superseded)

Current source: main `171430b` plus authorized audit and authentication review repairs (uncommitted). Schema 41;
no installed-app change, live provider call or new milestone activation. Preserve the existing
`.codex/config.toml` user change and the audit report/evidence from the previous turn.

### Current work (November 4)

Repaired the nine findings from [the audit](../docs/CODEBASE_AUDIT_2026-11-04.md): patched
Node baseline and bundle guard; version-bound sign-in/refresh and early disconnect; truthful
startup configuration; native Windows Claude fixtures and a corrected terminal secret check;
current standalone safety gates and Windows CI; current docs; derived qualification labels;
lazy secondary pages; concise tracking with preserved history.

Those schema-40 checks/bundle are historical: full PostgreSQL suite 720 pass/27 skip/zero fail,
22 current safety passes, TypeScript, web build, formatting, Windows Rust compilation and staging.
Claude's [independent review](../docs/CODEBASE_REPAIRS_INDEPENDENT_REVIEW_2026-11-04.md) found
M1/L1 authentication issues and L2/L3 evidence/handoff gaps. The authorized follow-up repairs
are recorded in [the follow-up report](../docs/CODEBASE_AUTH_FOLLOWUP_2026-11-04.md), including
schema-41 checks and hashes. C54 and full product acceptance remain partial. No
installed-app/database update or live provider call.

Claude's [follow-up review](../docs/CODEBASE_AUTH_FOLLOWUP_INDEPENDENT_REVIEW_2026-11-04.md)
passed M1/L1/L2/L3 with Lows F1/F2. That thread then repaired them at Jordan's request
([F1/F2 repairs](../docs/CODEBASE_AUTH_F1F2_REPAIRS_2026-11-04.md), ADR-0068); the repairs are not
yet independently rechecked. Current verification: **769 tests, 742 pass, 27 explicit skips,
zero failures**; current safety **22/22**. TypeScript, web typecheck, formatting and whitespace
checks pass.

Open older review items: **#77 L-1, #90 N-4, #128 N-6, #129 N-4**; descriptions and remaining
source-detail gaps are retained in [the current handoff](SESSION_HANDOFF.md).

### Next eligible prompt (November 4, superseded)

Next: **U02 focused independent recheck of the F1/F2 repairs** (`#settlePlanRequest` and the
three new tests), then owner-authorized acceptance work, including a migration-41 rehearsal on a
copy of a real schema-40 database.
Do not automatically install, publish, run a live provider, start new additions or advance the
pilot/thesis. Accepted owner decisions and the existing scoped grants remain authoritative.

## November 5 revision planning (documentation only)

Added docs/CREATOR_AGENT_IMPLEMENTATION_PLAN_2026-11-05.md and
CREATOR_AGENT_PROMPT_RUNBOOK_2026-11-05.md: all 19 owner revisions mapped to 18
implementation packages, plus eight retained backlog tracks and task prompts.
Coverage and prompt-fence checks passed. No application code, operational data,
configuration, grants, provider calls, installation or activation changed; prior test
results were not rerun. The actual project is C:\dev\creator_agent; the supplied
OneDrive workspace path no longer exists. A read-only Git status attempt reported
“must be run in a work tree”; exact candidate/dirty-state reconciliation is included
in P00. Next eligible remains the focused independent F1/F2 recheck, before additions.

## November 5: P00 remainder, P11 staging design, P14 capability matrix (documentation only)

- [P00 reconciliation](../docs/P00_RECONCILIATION_2026-11-05.md): the candidate is main `9fe673b`, schema 41;
  the next free migration is 42 and ADR 0069 (recheck, because parallel threads allocate them). The F1/F2
  independent recheck already **passed** and the migration-41 trial and upgrade are done, so the
  "Next eligible remains the focused independent F1/F2 recheck" lines above are superseded. #77 L-1
  and #128 N-6 details were recovered from their original reviews. The Nov 1 audit and pilot F2–F21
  findings have a status table.
- [Committee staging design](../docs/COMMITTEE_STAGING_DESIGN_2026-11-05.md) (P11): costed hosting
  and sign-in options, code gaps G1–G6 (only one OIDC subject can sign in; builds need Windows+WSL2),
  and decisions D1–D9 for Jordan. Nothing was chosen, created or bought.
- [Capability matrix](../docs/CAPABILITY_MATRIX_2026-11-05.md) (P14 inventory): only `python-build/1`
  and `python-terminal/1` are supported. Every other kind is unsupported or unverified. Also lists
  representative tasks and a proposed P15 order.

No code, data, configuration, provider call or installation changed, and no tests were run (docs only).
Next eligible: P01. P11 continues with tester accounts (G1) once started, and its deploy waits on D1–D9.

## P03 chat context (November 5, 2026, ADR-0070, migration 43)

Chat now answers general requests broadly. Each message has a context choice (Automatic,
General, My projects, Selected records); an explicit choice wins, and Automatic sends studio
records only when the message names them. The fixed rules no longer turn ordinary sentences
into approvals/blocked/next cards. Each answer records the context used, why, and any picked
records, shown in "What was sent". Instructions `chat-assistant-v2`. Fixture-verified only (fake
`claude`, disposable PostgreSQL 16 in the cloud container); no live call, no installed-app change.
Checks: typecheck and web typecheck pass; suite 771 tests, 738 pass, 28 skip, 5 fail (the known
PowerShell-wrapper tests, no `pwsh` in the container); formatting passes; dev-safety 19/20 (the
Windows `pg_ctl` path test cannot run on Linux). Browser walk
`tracking/evidence/chat-context/walk.mjs` passes in dark, light and phone width.
Next: a separate independent review of the P03 PR.

## P03 review fixes (November 5, 2026, ADR-0070 amendment, no migration)

Fixes the PR #136 review (project file reviews/PR136_CHAT_CONTEXT_REVIEW_2026-11-05.md): M1–M3,
L1–L5, N1–N2. Short studio questions ("What's blocked?", "What needs approval?") reach their
cards again; any explicit context makes a message a model question; Automatic mentions are
narrower; broad "research how…", "remember to…" and "stuck on my essay" are no longer
swallowed; General answers leave out earlier studio-record answers and say so; an explicit
studio context the setting refuses is refused at send; the picker lists titles only and
reloads; `inspectDatabase` compares the set of applied migrations (migration 43 kept; previews
take 44). Checks: typecheck, formatting; suite 772 tests, 739 pass, 28 skip, 5 known
PowerShell fails (no `pwsh`); dev-safety 19/20 (Windows `pg_ctl` path); chat-context walk rerun.
Next: a fresh independent review.
Re-review Lows (PR #139 re-review, same day): L-A picks survive a new conversation's first
message; L-B Selected answers also leave out snapshot-made earlier answers; L-C/L-D more
blocked/approval variants, "remember that…"/"note that…"/"save me…" stay questions, "my studio
apartment" is not a mention; N-A unknown migrations are named; N-B ADR wording. Same check
counts (772/739/28 skip/5 known pwsh); walk rerun on a fresh DB.
Third review (same day): L-1 blocked/stuck keeps the general-request guard ("How do I fix a
stuck build in Jenkins?" is a question; "Are any runs blocked?" is a whole-message studio form);
L-2 "Remember that idea…"/"Remember my thought…" save again; N-1 picks made before a new
conversation's first send are cleared when another conversation is opened.
Fourth review (same day): L-A picks clear on every conversation change, including to New
conversation and after delete, except the one the first send creates; L-B only singular
"that/my idea|thought|note" saves; L-C anchored "Which runs are blocked?", "Show me what's
blocked" forms; "Note to self:" saves, a "?"-only target is dropped. All reviewed phrasings now
live in one table test, tests/src/chat-classifier-table.test.ts.
Fifth review (same day): L-1 "about"/"to self" are dropped only straight after the verb, so
"Save my idea: About Time" keeps its text; L-2 curly apostrophes read as straight ones and joined
's matches ("Everything's stuck", "Why's it blocked?"); L-3 one polite wrapper ("Can you…",
"…please", "…and why?") is removed before the whole-message studio tests; nits: thought
experiments and "Remember: I/you/we…" are not saves, a target with no letter or digit saves no
text. All new cases are in the table test.
Sixth review (same day): L-1 "Note: we should build…" and "Remember: we could…" save again
(only "Remember: I prefer/said…" stays a remark); L-2 up to two greetings or fillers ("Hey,",
"Please, can you") and "tell/show me" before a question are removed before the whole-message
tests, and "Is it stuck?" counts; nits: "Note to self:buy milk" and emoji ideas save, bare
"to"/"waiting" no longer open approvals. Cases added to the table test.
Seventh review (same day): L-1 "Show me everything that's blocked" is a studio question again;
L-2 acknowledgement and punctuation lead-ins ("Thanks! What's next?", "Got it, …", "Hi there,
…", "So... …") are removed before the whole-message tests; nits: "Remember: I'm vegan" / "my
name is…" are remarks, "Waiting for an answer" is not an approvals question, "Note to self,
buy milk" saves "buy milk". Rows added to the table test.

## P07 preview lifetime (November 5, branch `claude/project-thread-7c9lp1`)

Previews can be **Timed** (default, 1–60 min) or **Until stopped** (ADR-0069, migration 44,
schema 44): no expiry; live while a preview page heartbeats within 3 minutes; abandoned
previews end and free their slot; links expire after 10 minutes and can be renewed by the
owner; Stop/Revoke cancels in-flight runs and records cleanup. Limits unchanged. Verified
locally on disposable PostgreSQL 16 in the cloud container (see the PR for counts); the preview
page script was walked in headless Chromium against a stand-in store. Not verified: a full
studio browser walk, the installed app, real WSL runs. Awaiting independent review.

## P01 + P02 (November 5, branch `claude/project-thread-pb1ge7`)

Activity destinations, Search reset and server-side sort/paging for Search and the Library;
details and checks are in [the handoff](SESSION_HANDOFF.md) and the PR. No migration, ADR,
installed-app change or live call. Not yet independently reviewed.

## P05 workspace files (November 5, branch `claude/project-thread-h4hwto-p05`)

Sources › Files (ADR-0072, migration 45, schema 45): upload by dropping files anywhere or with
Add files; exact originals and SHA-256 in PostgreSQL with numbered immutable versions; newest-
first list with search inside names and text; inert viewers for text, Markdown, JSON, CSV, code
and images; download of any version's original bytes; rename, link to records, delete/restore
and owner-only permanent deletion; per-file and per-workspace bounds from the environment.

Checked: `tests/src/files-api.test.ts` (real API and PostgreSQL: traversal names, retries,
duplicates, spoofed types, inline image headers, exact download, versions, search with line
numbers, size limits, links, stranger/viewer/other-workspace access, delete/restore/purge,
immutable versions), `files-inspect.test.ts`, and the restore test now round-trips a binary
file through backup and restore. Walked in headless Chromium at 1280 and 390 px: drag over the
Discover page shows the overlay, the drop uploads without leaving the page (an unsaved theme
stayed), the same file again is reported as a duplicate, the picker adds a CSV, Markdown
renders without running a `<script>` line, and the download's SHA-256 matches the source.
Not done (B01): Trash expiry, OCR, editors, conversions, PDF preview, related files, global
Search indexing, record-targeted drops. Awaiting review.

## P05 review fixes (November 5, PR #141 review, migration 45 amended before merge)

Fixes the PR #141 review (project file reviews/PR141_WORKSPACE_FILES_REVIEW_2026-11-05.md): L1
invisible and C1 characters stripped from names; L2 role checked before the body is read; L3
targeted duplicates link to their record and reused keys must name the same target; L4 upload
bodies get a size-scaled deadline while other requests keep 10 seconds; L5 tests for mid-body
cancellation, editor purge, workspace binding and retry keys in the tray (new
`web-transfers.test.ts`); L6 search returns a window from the first match's line, kept text
stays outside the quota (recorded in ADR-0072); L7 tray cleared when another person's session
starts; nits N1–N8 (N5 adds an index to migration 45, which has not merged anywhere yet).

## P05 re-review fix R-M1 (November 5)

The longer upload deadline is granted only inside the upload route, after authentication, the
role check and a declared size within the file limit; every other request on the API and web
ports keeps the 10-second body deadline, and a refusal sent while a body is still arriving
closes the connection. New `files-deadline.test.ts`: unauthenticated, over-limit and web-port
slow bodies close within 11.5 s, and a member's upload still arriving at 14 s is stored (the
test fails on the previous head).

## P04 guided start and readable Discover (November 5, branch `claude/project-thread-h4hwto`)

Discover now opens with three start choices and a Guided/Advanced switch over the same form
(ADR-0071). Guided folds routine settings under one-line summaries; a "What will happen" panel
shows run, permission, model access, effective limits, data class and output, each with its
source; a per-person, per-workspace preset (this browser) can replace the studio defaults; the
default plan connection is now one that is ready and qualified. Discover and Build share one
blocked-reasons list with buttons to the fixing tab; the empty-claims state points to Sources
instead of the CLI. No migration or API change.

Walked in headless Chromium on a disposable database (fixture workspace from `seed-research`,
budget and pricing added in the app): with only the six brief fields typed and one claim ticked,
Guided started a real discovery run and opened it under Monitor › Runs; phone width (390 px)
reads in one column. Already implemented and only inspected: Try completes when feedback is
recorded on the newest package (next-rules), meaningful run labels and newest-first defaults
(PRs #100, #101, #138). For P17: the first-run "No workspace yet" card still mentions
`pnpm cli seed-selection`; the Start-with-a-theme draft form is long; Guided does not yet
apply to Explore's own options or to Build; presets are browser-local. Awaiting review.

## P04 review fixes (November 5, PR #140 review, no migration)

Fixes the PR #140 review (project file reviews/PR140_DISCOVER_REVIEW_2026-11-05.md): L-1 a
picked model pins its connection; L-2 presets drop blank time and budget text; L-3 a failed
start opens the right fold and focuses the field, and the problem list items are buttons; L-6
"What will happen" shows a Ceilings row (plan requests used of the daily allowance, or budget
available and the overall spending ceiling left) and fold summaries name the source of every
value; L-7 merged main keeping main's ADR-0070; nits N-1 (no per-call charge text when model
calls are not pre-approved), N-2 (studio default, not connection caps, when no connection),
N-3 (the reset button and note say routine edits are reset), N-4 (setup blocker views are a
literal union, no cast), N-5 (no private class in presets). Recorded, not fixed: L-4 for P17
(Guided still needs the six brief fields and one claim; the output is a statement, not a
choice) and L-5 in ADR-0071 (Projects pages keep their own blocker text, for P17).

## P06 named notes (November 5, branch `claude/project-thread-h4hwto-p06`)

Sidebar Notes (ADR-0073, migration 46, schema 46): several private named notes per person and
workspace with a switcher, New, Rename, Archive/Restore, Write/Preview (safe Markdown) and
Export as `.md`. Existing notepads became a note named "Notes" with the same text and version;
unsaved notepad drafts in the tab carry over. Autosave and conflict recovery work per note.

Checked: `tests/src/sidebar.test.ts` (privacy across people and workspaces, versions, rename
keeps the text version, archive read-only and restore, no audit rows, member removal, invalid
names, concurrent saves, the 200-note limit under concurrent creates, migration 46 from the
layout before 46, every route with sign-in and CSRF) and `web-note-drafts.test.ts` (per-note drafts,
legacy draft hand-over, export names). Walked in headless Chromium at 1600 and 390 px: an old
notepad draft became "Notes", Preview formats Markdown and keeps `<script>` as text, Export
downloads the exact text, rename and archive work, an archived note is read-only, switching
notes right after typing saves the text, and the chosen note comes back after reload.
Not done: deleting notes, sharing, search over notes. Awaiting review.

## P06 review fixes (November 5, PR #142 review, no new migration)

Fixes the PR #142 review (project file reviews/PR142_NAMED_NOTES_REVIEW_2026-11-05.md): L-1
Archive waits for a save in flight and saves text typed during it, and a restored note brings
back text kept in the tab; L-2 the old `workspace_notes` rows are recorded in ADR-0073 as kept
until the installed app's upgrade is confirmed, then cleared by a later migration (queued);
N-1 ADR wording on old-page tabs; N-2 a legacy notepad draft is kept when the note already has
unsaved text; N-3 Export waits until the note's text has loaded; N-4 the migration test starts
"from the layout before 46" (wording fixed above).

## ADR-0076 builder path rule and refused-patch repair; P14 larger benchmark v3 frozen (November 6, branch `claude/project-thread-q1juny`, ADR-0076, no migration)

What works: the executor path dialect admits Python package files (`__init__.py`, `__main__.py`, `_x.py`) and still refuses dot, dash, `__pycache__`, device and empty segments. Builder packets carry `patch_rules` and `qa_runtime` (the QA command and the `-I` sys.path rule) as data; `builder/1` is unchanged, so both build-role qualifications stand. A submission the patch contract or scoped tool refuses changes nothing, is recorded as `refused-N.json`, and goes back to the builder as repair feedback within `max_repairs`/`max_calls`; the checkpoint names the last refusal. Set v3 (`config/repo-benchmarks/v3/`, own grader copy, `FREEZE.json` `aaf369d7…0e13`) freezes `p14-larger-ledgercheck-v3`, the v2 larger task unchanged; `scripts/p14-benchmark.mjs` takes `--set v3` and picks the set from a benchmark id.

Checks: `pnpm typecheck`, `pnpm format:check`, `pnpm test:db` 825 tests (792 pass, 28 skipped, 5 known PowerShell-wrapper failures). Live (dev studio from worktree `C:\dev\creator_agent_p14v3` = `02c7646` + the ADR-0076 executor files, no migration, `plan_roles` gpt-6-astra, $0): v3 stopped after attempt 1 (patch with `__init__.py` admitted; reviewer packet over the 24,000-character input cap). Jordan raised the cap to 60,000 (06:15 UTC) and v4 (`config/repo-benchmarks/v4/`, identical task) went **3 of 3, qualified**: each verified with 2 requests and no repair, grader 10/10 + 21/21 + structure. 7 plan requests in all. Results: `tracking/evidence/p14-benchmarks/RESULTS_V3_V4_2026-11-06.json`; doc sections 8–9.

Review fixes (PR #146 review M-1, L-1 to L-4): a refusal after a reviewed round now keeps that review as `previous_review`; scoped-tool refusals name the path; a directory, a path beneath a file and a no-op patch are refusals (repair feedback) instead of stopping the build; ADR-0076 corrected on Codex call counting. Re-review L-1: a patch with one changed path beneath another (either order) is refused too. 12 new build tests cover every refusal branch, the Codex route and the refusal reset. These changes touch only refused rounds, which the live v4 runs never hit, so the v4 result stands. Checks: see the PR.

Limits: the repair path was not exercised live. The dev studio still runs from the worktree; switch back with `.creator\studio\start-dev.ps1` once this PR is merged and the main checkout is updated. Next: a separate review thread for this PR.

## P08 automatic assessments (November 6, branch `claude/project-thread-rbtrzm`, ADR-0074, migration 47)

Compare can now assess every option of a problem automatically: an `r08_assessment` workflow
(migration 47, schema 47) sends one packet (the problem version, up to 8 options, up to 30
linked claims with passages, the anchored rubrics; nothing fetched) and writes one system
scorecard per option and rubric with full provenance (route, model, prompt, rubric and packet
hashes, cited claim versions and support, uncertainty). Code computes totals and ranks; unknown
stays a range. People edit a system rating into their own card with a reason; the original is
kept and marked replaced. System cards cannot clear ethics or access gates, never select, and
are marked stale (not counted) when the problem, an option, a rubric or the evidence changes.
Plan routes need a scoring qualification on the new `assessment-synthetic-v1` benchmark
(draft for owner review); fixture connections use plain rules, labelled as such.

Checked: `tests/src/assessment.test.ts` (fixture run with provenance, ties, re-run archiving;
edits keep the original, forged/model cards and system-card revisions refused, edit of a
replaced card refused; support retraction and problem revision mark cards stale; bad answers
repaired then failed with no cards; unknown ratings stay a range; owner-only start) and
`tests/src/assessment-benchmark.test.ts` (benchmark bound to the current prompt, fixture and
instruction-obeying answers refused). Not done: owner review of the benchmark; live run.

## P08 review fixes (November 6, PR #144 review, no new migration)

Fixed every finding of the PR #144 review (project file reviews/PR144_ASSESSMENTS_REVIEW_2026-11-06.md;
ADR-0074 amendments): M-1 claims linked or unlinked after an assessment mark it stale
(`linked_hash`); M-2 Compare shows each system card's ratings, rationales, cited claims,
confidence, uncertainty, gate notes and provenance; M-3 Edit targets the exact system card and
a person's card moves on to replace a newer assessment; L-1 new ratings must cite current active
evidence; L-2 a late older assessment never replaces a newer one; L-3 packet limits recorded;
L-4 `admits_assessment` drives the Compare readiness check; L-5 edits name their author; N-1
comment; N-2 plan provider is the connection kind; N-4 more than 8 options assesses the first 8
with a note. Also: qualification starts take up to 256 KiB (the assessment benchmark did not fit
in 128 KiB on the trial copy). N-3 unchanged.

Checked: new DB tests (unlinked claim → stale; edit moves on after "Assess again" and cannot move
back while the newer one is current; old evidence version refused; a late older assessment writes
nothing), the benchmark size check, and a browser walk on a throwaway database
(tracking/evidence/automatic-assessments/walk.txt, 16/16 PASS, fixture only, $0). Full suite:
806 tests, 772 pass, 28 skip; failures only the 5 known PowerShell-wrapper tests plus one
chunked-body test whose oversized body was under the new 256 KiB cap (fixed and re-run green).

## P08 split assessment requests and L-6 (November 6, PR #144, no new migration)

The first live assessment on the trial copy failed with `output_cap_exceeded` (19,510 characters
against the plan route's 16,000). An assessment now sends one request per batch of at most four
option-and-rubric pairs and writes scorecards only when every batch succeeds (ADR-0074
amendments). The preview reports the request count and Compare sizes its limits from it. Re-review
L-6: the edit form now says older claim versions must be replaced and offers to cite the current
versions. Assessor prompt and benchmark unchanged, so qualification b9ad4984 on the trial copy
still counts. Checked: assessment DB tests (two-batch run records every card, unknown answers per
batch, limits too small refused) and the full suite; live re-run pending on the trial copy.

Re-review at 7eaf45d (L-7, N-5): a batch that fails for good now stops the workflow through the
shared stopper, so queued sibling tasks are cancelled and leased ones awaited (only reachable
through the API with concurrency above 1). New tests: a domain check of the stop with a queued,
leased and cancelled sibling, and a DB test where batch 1 succeeds, batch 2 fails after its
repair and no card is written.

## P11 preparation: tester accounts, sample workspaces, upload cap (November 6, branch `claude/project-thread-hdk4s6`)

ADR-0075, migration 48, schema 48 (migration 47 is reserved for P08 in parallel). More than one
person can now sign in through OIDC: allow-listed tester identities each get their own actor,
an expiry and an editor or viewer role in their own synthetic sample workspace. `pnpm ops
tester-add`, `tester-list`, `tester-reset` and `tester-remove` manage them from the command
line; reset retires the old workspace and seeds a fresh one, removal disables the account and
ends its sessions, and neither deletes records. Testers are refused on Settings, plan
connections, payments, campaigns, GitHub, portfolio scheduling, operations and desktop routes,
and the stores refuse them new workspaces, membership changes, owner policy actions and the
spending ceiling. Each person may have at most `CREATOR_FILE_CONCURRENT_UPLOADS` (default 2)
uploads in flight (PR #141 review follow-up).

Checked on a disposable PostgreSQL 16 database in the cloud container: new
`tester-accounts.test.ts` (real API with a local OIDC provider: stranger refused, owner subject,
duplicate, past expiry and owner role refused, tester signs in as its own actor and lists only
its sample, editor writes and viewer cannot, owner's and other tester's workspaces, files and
notes not found, every owner-only route 403 while the owner keeps them, store-level refusals
even with an owner membership inserted directly, reset keeps the old records, expiry and
removal end live sessions, concurrent resets leave one current workspace) and a new
`files-deadline.test.ts` case (two slow uploads at the cap stay open, the third gets 429 at once,
dropping one frees its slot). The owner-only API check was confirmed to matter: with it
disabled the tester test fails. The OIDC test provider moved to `tests/src/oidc-idp.ts`, shared
with `auth-api.test.ts`. Not deployed; D1–D9 still open. Not done: committee profile (G6),
per-tester quotas (G5), tester model route (G4), local Compose rehearsal, tester guide.
Full `pnpm test:db` (PostgreSQL 16): 799 tests, 765 pass, 28 skipped, 6 failed: the five
PowerShell-wrapper tests that always fail in the container (no pwsh), and the new upload-cap
case, whose 429 worked but whose assertion read the error body wrongly; fixed and rerun with
the auth, tester, storage and deadline suites (14/14). Typecheck and format check pass.
Awaiting review.

## P11 review fixes (November 6, PR #143 review, no new migration)

Fixes the PR #143 review (project file reviews/PR143_TESTER_ACCOUNTS_REVIEW_2026-11-06.md): L-1
`addMember` refuses a tester as owner; L-2 the upload slot is held until the response closes
(new test holds the store step and gets 429 for a second upload; it fails with the old
request-close release); N-1 artifact registration checks the owner role before reading the
product store; N-2 tester sessions end no later than the account; N-3 `pnpm ops tester-extend
[--restore]`; N-4 a failed seed after `tester-add` says to run `tester-reset`. N-5 (numbering
with P08) is passed to P08. Tests added to `tester-accounts.test.ts` and
`files-deadline.test.ts`.

## P14 repo benchmarks frozen (November 6, branch `claude/project-thread-5g8cg6`, no migration or ADR)

- [Repo benchmarks](../docs/REPO_BENCHMARKS_P14_2026-11-06.md), **version 2** (v1 was replaced before any run
  after review findings M-1..M-4 and L-1..L-6): small `p14-small-wordtally-v2` (one module, 10 studio cases with 6
  held out, 8 extended) and larger `p14-larger-ledgercheck-v2` (entry point plus a 3-module package, 10 studio
  cases with 5 held out, 21 extended and a structure check) for `python-build/1`.
- The grader is frozen with the cases (`config/repo-benchmarks/grader.mjs`): it compiles every file, merges
  stderr into the compared log like studio QA, and names the freeze, grader, spec and package hashes.
  `compare-spec` binds the studio's stored spec to `spec.json`. `FREEZE.json` SHA-256 `e762e0dd…45dbcd`.
- Every listed known failure has a mutant in `tests/src/p14-benchmarks.test.ts` that the cases named for it
  catch. Cases and grader were committed (`4b4c26e`) before the reference solutions and the freeze.
- Limits found: QA runs at most 10 cases per build, only dependency-free builder tasks build, and
  `python3 -I` leaves `src/` off the import path. The plan connection allows 10 requests per run, so each
  attempt uses its own run.
- Live runs: Jordan gave a typed OK in advance. The dev studio was migrated 40 → 41 with his typed OK (backup
  `C:\CreatorAgentBackups\creator_studio-20261105-200007-pre-migration41.dump`) and is ready; builds wait for
  the v2 re-review.
- **Live results (Nov 6, 9 plan requests, $0):** small `p14-small-wordtally-v2` **3 of 3, qualified at its declared
  scale** (each 2 requests, 0 repairs, QA 10/10, reviewer clean, grader 10/10 + 8/8 under Bubblewrap). Larger
  `p14-larger-ledgercheck-v2` **0 of 3, not qualified**: every builder patch included `src/ledger/__init__.py`, which
  the executor's path rule refuses (segments must start with a-z or 0-9); the builder is never told the rule and the
  studio checkpoints instead of repairing. Evidence `tracking/evidence/p14-benchmarks/RESULTS_2026-11-06.json`.
  Next: a follow-up to state the path/`sys.path` rules to the builder (or allow `__init__.py`) and turn a refused
  patch into repair feedback, then a new larger-benchmark version.

## X10 readiness test clock fix (November 6, branch `claude/project-thread-5z9ubg`, no migration/ADR)

- From 2026-11-06 08:15 UTC the committed-register test in `tests/src/x10-readiness.test.ts` failed everywhere
  because it read the real clock and the owner-pilot window in `config/owner-pilot.json` had ended. The test now
  derives fixed times from the committed window (its midpoint, one second before the end, the end itself, one second
  after): the plan is ready up to the last second and refused with "Pilot window has already ended." from the end
  on; mutating the gate to `<` or to an early cut-off each fails the test (review L-1/L-2). Jordan's pilot dates and the
  production gate (`checkPilot`/`evaluateReadiness`, which still default to the real time) are unchanged.
- Checks (cloud container, no PostgreSQL): x10 test file 5 pass / 1 DB skip (failed 4/1 before the fix), rebased on main after #146;
  `pnpm check` 835 tests, 534 pass, 296 DB skips, 5 fail (the known no-`pwsh` wrapper tests); formatting passes.

## P15 slice 1: static web recipe (November 6, branch `claude/project-thread-ja3wd1`, ADR-0078, no migration)

- New recipe `static-web/1` ([design, limits and owner setup](../docs/STATIC_WEB_RECIPE.md)): a task whose frozen
  checks are all `browser_check` with `browser_cases` builds a plain HTML/CSS/JS site from the reviewed
  `static-site/1` template; CLI tasks keep `python-build/1`; a mix is refused. Products without the new `recipe`
  field are unchanged. The spec form edits browser cases (one typed step per line, held-out flag).
- QA: the reviewed checker `packages/executor/worker/web_recipe.py` runs inside the existing Bubblewrap + systemd
  unit with a web policy, serves `site/` on loopback inside the sandbox and drives the pinned Chrome for Testing
  headless shell 156.0.8078.47 over a pipe; steps run in an isolated world; any page error or outside request
  fails the case. The browser is an owner-run, hash-checked install (`install_browser.py`); the studio installs
  nothing.
- Preview: the site is framed from its own `w<id>-<token>.localhost` origin with a session-bound HMAC token, a
  strict CSP and per-request lease and package checks; no command runs or terminal for web previews; hosted
  studios refuse them.
- Frozen benchmark `config/web-benchmarks/p15-small-signup-v1` (10 cases, 6 held out, 9 known failures, checker
  hash in `FREEZE.json`) and `scripts/p15-web-benchmark.mjs` (verify, score, mutants).
- Checks (cloud container, Linux, PostgreSQL 16): full `pnpm test:db` 851 tests (850 in the run plus the always-on freeze test added after), 816 pass, 28 skips, 6 fail: the 5 known no-`pwsh` wrapper tests and the opt-in REAL CHECKER test, which failed only because `pnpm format` had rewritten the frozen benchmark files. The exact frozen bytes were restored (all hashes match `FREEZE.json`), `config/web-benchmarks/` is now in `.prettierignore`, an always-on test checks the freeze, and the REAL CHECKER test passes again (reference 10/10, 6/6 held out, all 9 known failures caught; about 0.8 s per case). TypeScript, web typecheck and formatting pass.
- Not done: WSL2 worker run, exported-package start outside the studio and the live role qualification (all need
  Jordan's typed OK; packet in the design doc). The web recipe is **unqualified**.

## P15 review fixes (November 6, PR #149 review, ADR-0078 amendment, no migration)

- Fixed every finding of [the review](../docs/PR149_STATIC_WEB_RECIPE_REVIEW_2026-11-06.md) (no High, M-1/M-2, L-1..L-7) before
  any live run: worker, WebSocket and WebRTC traffic and service/shared workers now fail a case; web builds are
  labelled unqualified trials (`QUALIFIED_RECIPES`, manifest `role_qualification`, build and Try pages); dialogs and
  document loads fail with named reasons; the preview drops modals, removes the frame when the preview ends, checks
  the frame token before counting a viewer and answers every refusal alike; typed steps round-trip and selectors are
  shape-checked; the benchmark script runs the bridge's own `sandbox_args` and `verify_browser`; banner says links can
  leave; L-7 recorded with a browser update plan ([design §10](../docs/STATIC_WEB_RECIPE.md)).
- Benchmark v1 replaced before any run by `p15-small-signup-v2` (checker changed; same cases, spec content and
  reference; 14 known failures incl. 5 hostile pages). Reference 10/10 (6/6 held out), all 14 caught, twice in a row.
- Checks (cloud container, PostgreSQL 16, real browser): `pnpm test:db` 851 tests, 818 pass, 28 skips, 5 fail (the
  known no-`pwsh` wrapper tests); the REAL CHECKER test passes. TypeScript, web typecheck and formatting pass.
- Jordan gave a typed OK (11:28) for the WSL browser install and the 3 live builds; held until the re-review.

## P15 re-review fixes (November 6, PR #149 re-review at `aec1dc2`, ADR-0078 amendment, no migration)

- [Re-review](../docs/PR149_REREVIEW_2026-11-06.md): no High or Medium. Fixed L-8 (popups fail the case; 1 s settle after
  the last step; docs, ADR and manifest claim only "no outside request seen during the frozen cases"), L-9 (no global
  qualified switch: `unqualifiedTrial` lifts the label only for a recorded pass on the build's own connection, model and
  role-prompt hashes; none recorded), N-1 (hostile known failures pin their reason), N-2, N-3, N-4 (`PINNED_BROWSER` pin
  date, build page shows when the monthly re-check is due or overdue).
- Benchmark v2 became `p15-small-signup-v3` before any live run (popup and late-request known failures). Reference 10/10
  (6/6 held out); all 16 known failures caught, each for its own reason, in two consecutive runs.
- Checks (cloud container, PostgreSQL 16, real browser): `pnpm test:db` 853 tests, 820 pass, 28 skips, 5 fail (known
  no-`pwsh` wrapper tests); REAL CHECKER passes. TypeScript, web typecheck and formatting pass.
- Browser install and live builds (Jordan's typed OK 11:28) still held until a clean review.

## P15 third-review fixes (November 6, PR #149 third review at `e9b5a68`, ADR-0078 amendment, no migration)

- [Third review](../docs/PR149_THIRD_REVIEW_2026-11-06.md): no High or Medium. Fixed L-10 (trial label hashes the
  prompts recorded in the build's `intent.json`, and only a pass on the current benchmark version in
  `RECIPE_BENCHMARKS` counts), L-11 (build page shows the newest package's own label; artifact summaries carry
  `role_qualification`), N-a, N-b (checker reports popups and unsupported workers in `unsupported`, apart from
  `outbound`), N-c (escaped backslash then a comma is refused).
- The N-b checker change made benchmark v3 `p15-small-signup-v4` before any live run. Reference 10/10 (6/6 held out);
  all 16 known failures caught, each for its own reason. `verify` passes and checks `RECIPE_BENCHMARKS`.
- Checks (cloud container, PostgreSQL 16, real browser): `pnpm test:db` 854 tests, 821 pass, 28 skips, 5 fail (known
  no-`pwsh` wrapper tests); REAL CHECKER passes. TypeScript, web typecheck and formatting pass.
- Browser install and live builds still held until a clean review.

## P15 live web qualification (November 6, Jordan's PC, no migration)

- Under Jordan's typed OKs (11:28, 20:24 UTC): pinned browser installed in WSL; dev studio `creator_studio` backed up
  (`C:\CreatorAgentBackups\creator_studio-20261106T204916Z-pre-p15.dump`), migrated 48 to 49 and run from worktree
  `C:\dev\creator_agent_p15` (`b73bd95`) via `.creator\studio\start-dev-p15.ps1`.
- `p15-small-signup-v4`: **3 of 3** on `plan_roles` (`4e4a7bec…`, `gpt-6-astra`): each verified in 2 requests, no repair,
  QA 10/10 (6/6 held out), reviewer approved, exported package 10/10. 6 requests, $0. Jordan saw the preview page in
  its frame in Chrome; WebView2 not observed. [Results](evidence/p15-benchmarks/RESULTS_P15_V4_2026-11-06.json).
- `RECIPE_QUALIFICATIONS` now holds that pass, so new web builds on that connection, model and prompt pair are no longer
  labelled unqualified trials. To return the dev studio to main: stop `start-dev-p15.ps1` and start
  `start-dev-main.ps1` once `C:\dev\creator_agent_main` is at schema 49 or later.

## P09 why this response and non-code proposals (November 6, branch `claude/project-thread-raqxjh`, ADR-0077, migration 49)

- Decide shows **Why this response** for the focused problem: the chosen response (the current selection's advancing
  options, or the top suitability rank when nothing is selected), its reasons and "would change if", and for every
  software or hybrid option not chosen, the criteria it is behind on, the ones nobody rated (unknown, not low), its
  open build gates, its humility review and specific evidence or conditions that would make it preferable. Computed
  by code from the records (`GET problems/{id}/explanation`); no model call.
- New **Projects › Proposals** tab: a recommended non-code option (existing tool, process change, human-led, hybrid
  or investigate) gets a versioned `proposal` record (migration 49) with 15 sections, drafted only from records with
  everything else marked unknown. Document checks (completeness, citation fidelity, changed problem/option/selection),
  reviews bound to one version (verdict, four marks, comments), revisions with a reason, older versions readable,
  Markdown download and "Save to Files" (P05). Software options are refused ("goes to a spec and a build").
- Pilot **F9** resolved in code: the humility gate judges a hybrid option, or its spec, on the hybrid comparison
  (disposition build or hybrid); plain software is unchanged. Jordan confirmed this on November 6 ("Judge the hybrid row").
- Checks (cloud container, local PostgreSQL 16): `tests/src/proposal.test.ts` (4 DB tests: explanation, F9 gate,
  draft/version/check/review/export, API download, save to Files and viewer refusal) and
  `tests/src/proposal-domain.test.ts` (4); browser walk `tracking/evidence/proposals-ui/walk.mjs` with screenshots
  in `tracking/evidence/proposals-ui/screens/` (no horizontal scroll at phone width). Full `pnpm typecheck` + `pnpm test:db`: 843 tests, 810 pass,
  28 skip, 5 fail (the known no-`pwsh` wrapper tests); `pnpm format:check` passes. CI not run (no Actions minutes).
- Review fixes (independent review at d99a7ff, Lows L-1–L-7 and nits N-1/N-2, see ADR-0077): drafts cite claims
  instead of copying them; the export is the same bytes for the same version (no export time, no reviews), so
  Save to Files keeps one copy; "ready" is refused while checks block and self-reviews are marked; one-line titles
  and escaped headings in the export; evidence read in one transaction with errors surfaced; a spec is judged by
  the option version it cites (new admission test); at most 60 cited claims; append-only reviews with a workspace
  FK; case-insensitive list filter. Checks after the fixes: proposal tests 5 DB + 6 pure pass; full `pnpm typecheck` +
  `pnpm test:db` 850 tests, 817 pass, 28 skip, 5 fail (the known no-`pwsh` wrapper tests); `pnpm format:check` passes;
  the browser walk passes again (no horizontal scroll at phone width). Re-review fixes (L-A fenced section text and
  escaped record text, N-A–N-C): same totals, 850 tests, 817 pass, 28 skip, 5 known `pwsh` fails; walk passes.
- Not done: model-assisted drafting, richer export formats; real-world execution and efficacy of any proposal stay
  unverified.

## State review cleanup (November 10, branch `claude/project-thread-7r0ehf`, PR #151, no migration or ADR)

- From the [November 10 state review](https://claude.ai/artifact/7KiojJQSaz5Mf1p3DTpFcA) (no High; four Medium, eight Low).
  Rewrote the top of this file, `BUILD_STATUS.md`/`SESSION_HANDOFF.md`, `docs/CURRENT_STATUS.md`, the runbook note,
  `README.md` and `docs/LOCAL_DEVELOPMENT.md` to main `e08e0a4`, schema 49 (M4). The November 4 tops are kept.
- Web recipe record (M1): the two stale "`RECIPE_QUALIFICATIONS` is empty" lines are corrected (a dated note is appended to
  the results file; nothing removed). PR #150 review M-1 is restated as open for Jordan; the record is unchanged.
- Fixes: `CREATOR_SESSION_FILE` is no longer read as a secret file by the API and migrations (L2, with a test);
  `pnpm cli help` prints plain usage and exits 0 (L7); the Windows-only foreign-listener safety test skips elsewhere (L8);
  a failed Revoke or Stop keeps its message (#90 N-4, first point; its second point, a stale poll error, was fixed November 12); the comparison's call counts are tested (#77 L-1, `manifestCalls`);
  no bare `: ` label for a control-character source title (PR #148 N-I).
- Left open: `config/owner-pilot.json` status, the installed-app upgrade and the web record decision (Jordan); #128 N-6,
  #129 N-4, PR #150 N-1..N-3; the qualification record living in source (L1). `t17-test.log` stays (the X10 manifest lists it).
- Checks (cloud container, PostgreSQL 16): TypeScript, web typecheck and formatting pass; full suite 867 tests, 833 pass,
  29 skips, 5 fail (the known no-`pwsh` wrapper tests); standalone safety 22 tests, 19 pass, 3 skips, 0 fail. GitHub CI
  cannot run (no Actions minutes). The #90 N-4 change was not walked in a browser. Not independently reviewed yet.
- Next eligible: P10 and P16 (in progress in their own threads).

## Web recipe owner observations, attempts 2 and 3 (November 10, no migration or ADR)

- Resolves PR #150 review M-1. With Jordan's request, the dev studio was restarted on his PC from
  `C:\dev\creator_agent_p15` (`b73bd95`, `start-dev-p15.ps1`; the stopped `creator-agent-local-db-1` container was
  started; no migration). Jordan opened the private previews of attempt 2 (artifact `68654f2d`, commit `bf373f5752`,
  manifest `b49c9fec…`) and attempt 3 (`c9a519b5`, `d81a8cc8c6`, `419e6fd0…`) in Chrome; both showed the sign-up page in
  its frame. Recorded in `RESULTS_P15_V4_2026-11-06.json` (`owner_observation.later_observations`) with his four
  screenshots in `evidence/p15-benchmarks/owner-previews-2026-11-10/` and their hashes. The frozen per-attempt pass bar
  is now met for 3 of 3; `RECIPE_QUALIFICATIONS` is unchanged. Observed four days after the runs, on the same packages.
- The Try list names packages by commit, not by artifact id; the guide's "find artifact X" steps should say so (UX note).
- The dev studio is still running on Jordan's PC and holds the installed app's ports until it is stopped.

## Owner pilot recorded as finished (November 10, no migration or ADR)

- Jordan's decision in the project thread (2026-11-10 08:37 UTC): the owner pilot is finished, not extended.
  `config/owner-pilot.json` now says `status: completed` with `finished_by`, `finished_at` and
  `docs/OWNER_PILOT_LOG.md` as evidence; the log has a "Pilot finished" section stating what it holds and what it
  does not (per-run owner minutes stay unknown). This supersedes the "Owner pilot ... still says `running`" open
  item above.
- Readiness gate (`packages/orchestrator/src/readiness.ts`): a completed pilot is judged by its evidence, so its
  past window no longer refuses it; a pilot that has not finished is still refused after its window. X10 stays NOT
  READY (readiness rows still need owner inputs). `docs/X10_ACCEPTANCE.md` no longer says the pilot was not run.
- Nothing on Jordan's device or in any studio database records the pilot's status (no runtime consumer of
  `owner-pilot.json`), so no app or database step is needed.
- Checks (cloud container): typecheck and format check pass; the X10 readiness tests pass; `pnpm readiness
pilot-check` reports the gate ready with no refusals. Full suite 1,548 tests: 1,511 pass, 32 skipped, 5 failed (the known PowerShell-wrapper tests, no pwsh). Next eligible: unchanged (P10 and
  P16 in their threads; then the installed-app upgrade, P12 once a search provider is chosen).

## PR #155 review fixes (November 10, no migration or ADR)

- Independent review of PR #155: no High, M-1 and L-1..L-3, all fixed here.
- M-1 and L-1: the pilot log's finish note no longer says F2–F21 are fixed; it points to the P00 reconciliation table
  (F2 open, F5/F7/F15/F17 web/F18 partly open as of November 5, F9 addressed by P09). It now says the 3-in-a-row stop
  rule never fired, with at most 2 failures in a row counting qualifications and builds.
- L-2: `checkPilot` now requires, for a completed pilot, `finished_by`, an ISO `finished_at` that is not before the
  window starts and not in the future, repository-relative evidence paths, and evidence other than
  `config/owner-pilot.json`. Negative tests cover each.
- L-3: the "Owner pilot" open item at the top of both tracking files, runbook step 4 and the `checkPilot` doc comment
  are current. The double blank line before the previous section is removed.

## PR #156 re-review fixes (November 10, no migration or ADR)

- Re-review of PR #156: no High or Medium; L-1..L-3 and a nit, all fixed in the same PR with negative tests.
- L-1: pilot evidence paths are normalised before the "not the pilot config itself" check, so `./config/owner-pilot.json`,
  `config//owner-pilot.json` and `docs/../config/owner-pilot.json` are refused too.
- L-2: pilot evidence must be a file. Empty, blank, `.`, and folders such as `docs` are refused. `checkPilot` and
  `evaluateReadiness` now take an `isFile` check for this; readiness rows keep `exists`, since they cite evidence folders.
- L-3: times must name a real calendar date and clock time (no month 13, February 30 or hour 25), both for
  `finished_at` and for the window, so a running pilot with an impossible end date is refused.
- Nit: `finished_by` must be non-blank text.
- Final review Low (at 1b79084): the "not the pilot config itself" check is now case-insensitive, so
  `Config/Owner-Pilot.json` (the same file on Windows) is refused; test added. Checks (cloud container, PostgreSQL 16):
  typecheck and format check pass; `pnpm test:db` 867 tests, 833 pass, 29 skipped, 5 fail (the known no-`pwsh`
  wrapper tests), the same counts as main.

## P16 runbook export (November 10, branch `claude/project-thread-tq4rcm`, PR #152, ADR-0080, no migration)

- **What works.** A spec (Projects › Build) or a non-code proposal (Projects › Proposals) can be exported as a
  standalone runbook: a ZIP with a README, the shared project contract, requirements and visible acceptance cases,
  the task plan in dependency order, the proposed stack and limits, decisions (decided / proposed / assumptions /
  still open), evidence, recovery steps, one prompt per step with prerequisites, scope, expected artifacts and a
  completion gate, a standard-library Python runner for command-line cases and a `runbook/1` manifest with a
  SHA-256 per file. Download or "Save to Files". Guide: [docs/RUNBOOK_EXPORT.md](../docs/RUNBOOK_EXPORT.md).
- **Rules.** Computed on read by code from one saved version (no model, nothing stored, nothing granted); held-out
  cases are dropped and only counted; well-known credential formats and personal folder paths are replaced and
  counted; the same version gives the same bytes; an unfrozen spec, replaced selection, changed option, missing
  evidence or a spec without executable cases is stated in the bundle; an invalid task plan is refused; every export
  passes `validateRunbook` or fails.
- **Checks (cloud container, local PostgreSQL 16).** `tests/src/runbook-domain.test.ts` (10 pure tests, including the
  shipped runner executed with Python against a reference program and a wrong one) and `tests/src/runbook.test.ts`
  (2 PostgreSQL/API tests). Browser walk `tracking/evidence/runbook-export/walk.mjs` in fixture mode: both panels,
  both downloads validated from their bytes, save to Files twice keeps one copy, no horizontal scroll at phone
  width. `pnpm typecheck` and `pnpm format:check` pass. Full database suite: see the PR description for the totals of
  the final run; the only failures are the 5 known no-`pwsh` wrapper tests, plus one `test:dev-safety` test that
  needs `pg_ctl.exe` (Windows only; it fails the same way on main in this container). CI did not run (no Actions
  minutes), so the Windows job is unverified.
- **Not done.** The plan's independent-consumption gate: a separately scoped implementer building the synthetic
  project from only `tracking/evidence/runbook-export/synthetic-bundle/` in a clean workspace. Not run here, so
  "no missing context" is unverified. Also no browser-case runner, no CLI command, Markdown and ZIP only.

## P16 runbook export: clean-room gate and fixes (November 10, PR #152)

- **Gate result.** A separate session built the synthetic project from only the committed bundle (at `c97bff3`) in an
  empty folder and froze it before the fixture was opened. Both held-out cases then passed on a fresh clone. Record:
  [tracking/evidence/runbook-export/clean-room-2026-11-10.md](evidence/runbook-export/clean-room-2026-11-10.md).
  Limits of that run: one session did all six prompts, the implementer was the same kind of model that built the
  exporter, and A3 was judged only by the implementer.
- **Its findings, fixed in the generator.** F1: a check a person must judge is now "carried out and recorded as
  provisional" in a task's gate, and the contract says an unnamed judge is not a reason to stop. F2: the runner adds
  `-B` and setup adds a `.gitignore` for the Python stack. F3: the contract names the root files no task owns, and the
  review step checks risk mitigations and may fix `README.md`. F4: unclear readings go in `ASSUMPTIONS.md` and are
  copied into the hand-over. F5: `.gitkeep` in empty folders. F6: a reviewer task reviews only its own checks, writes
  to a named file and says whether it wrote the code. F7: the contract defines `<bundle>` and the source archive goes
  outside the project.
- **Checks.** 25 runbook and proposal tests pass (one new test for these fixes; the runner test now also proves no
  `__pycache__` is left). `pnpm typecheck` and `pnpm format:check` pass. The example bundle was regenerated
  (hash `409d0fb8…`). The regenerated bundle has **not** been through a second clean-room run.
- **Second clean-room run (at `cf820c6`).** Both held-out cases passed again and F1 to F7 were found resolved; the run
  was not blind (the implementer had seen the first bundle and the held-out cases). Its three Lows are fixed: N1 the
  unclear-reading rule now says "the reading that does less and refuses more", N2 task gates say a line added to
  `ASSUMPTIONS.md` is allowed, N3 setup says to leave `.gitkeep` in place. The bundle after these three wording changes
  has not been consumed again.

## P16 runbook export: independent code review fixes (November 10, PR #152)

- **Review** of `ff29f25` by a separate thread: no High, 2 Medium, 8 Low
  (`/mnt/project-files/reviews/PR152_RUNBOOK_EXPORT_REVIEW_2026-11-10.md`). All fixed:
  M-1 an action runbook's `PLAN.md` is rendered inside the export from the redacted proposal, and the self-check reads
  Markdown with escapes removed; M-2 a missing humility review, one the pre-build gate would not accept, or unresolved
  ethics is a warning and an open decision, with ethics and dissent in `DECISIONS.md`; L-1 a failed self-check or an
  oversize bundle is `INVALID_CONTRACT` with its reason, slugs cannot look like credentials, the held-out check reads
  JSON; L-2 WSL, network-share and spaced Windows profile paths plus `glpat-`, `hf_`, `npm_` and `Basic` values; L-3
  held-out-only checks get their own gate wording and a review never lands in a code file; L-4 one proposal read per
  export; L-5 `STACK.md` and setup state the Linux `\n` and `python3` assumptions; L-6 the panel offers the frozen
  version when a draft is current; L-7 README states the hash rule, guide and ADR updated, walk records its commit;
  L-8 `evidenceFile` uses the escaped title test.
- **Checks at the fix commit (cloud container, PostgreSQL 16).** `pnpm typecheck` and `pnpm format:check` pass. Full
  suite `node --test tests/dist/*.test.js`: 884 tests, 850 pass, 29 skipped, 5 fail (the 5 known no-`pwsh` wrapper
  tests). `pnpm test:dev-safety`: 22 tests, 19 pass, 3 skipped, 0 fail. Browser walk rerun with a new step for the
  frozen-version offer (`screens/04-frozen-version-offered.png`); `walk.json` records the commit it ran on. CI did
  not run (no Actions minutes). The bundle after these changes has not been through another clean-room run.
- **Re-review (at `08069db`): no High or Medium; all earlier findings fixed.** Its two Lows and two nits are fixed:
  R-1 a spaced account name in a path continues for at most two capitalised words, so ordinary text after a path is
  kept; R-2 when unresolved ethics is the gate's only objection the bundle says the owner's ethical judgement is
  needed, not that the studio would refuse; the README says the owner runs the cases when every case is held back;
  the frozen-version button ignores a superseded response. Full suite after these: 884 tests, 850 pass, 29 skipped,
  5 fail (the known no-`pwsh` tests); `test:dev-safety` 0 fail; typecheck and format pass; walk rerun.
- **Final review (at `e9bcc95`): no High or Medium.** P-1 the account name in a path continues for one or two
  words of any case only when what follows the separator is clearly more path (a profile folder, another folder, a
  file name with an extension); P-2 Windows profile paths match in any letter case; N-1 the ethics-only wording uses
  the gate's own `needs_judgment`; N-2 SESSION_HANDOFF brought up to date; N-3 README names wholly held-back checks
  when they are mixed with manual ones. Tests cover every string the review listed. Full suite after these: 884 tests, 850 pass, 29 skipped, 5 fail (the known no-`pwsh` tests); `test:dev-safety` 0 fail.
- **Second re-review (at `ffb5a12`): no High or Medium.** R2-1 a two-word account name before one last folder or a
  bare separator is removed again (a last segment that ends the text or line, or a separator followed by a space,
  quote, bracket or the end, now counts as more path); R2-N2 names of up to four words, with digits or an apostrophe
  (`O'Brien`), are removed; R2-N3 lower-case macOS `/users/…` and lower-case profile folders on the Unix arm are
  matched, and the guide names the forms still not covered. Every string the review listed is a test row; probes of
  100k to 320k characters finish in about 10 ms. Full suite after these: 884 tests, 850 pass, 29 skipped, 5 fail (the known no-`pwsh` tests); `test:dev-safety` 0 fail.
- **Third re-review (at `b938e15`): 1 Medium, 2 Low, 3 nits, all addressed.** R3-1 (Medium) the last-segment rule
  backtracked cubically on long runs of closing brackets (5,000 took 47 s); the segment class no longer holds closing
  brackets and each part matches one way, so 20,000-character runs take a few milliseconds, with a timing test.
  R3-2 lower-case `/users/name` counts only before a profile folder, so routes such as `/users/me` are kept (test
  rows). R3-3 a last folder closed by a backtick, quote or bracket or followed by a comma is removed whole. R3-N3 the
  Unix arm has its own name class (no dead `replace`). R3-N1 and R3-N2 are named in the guide as limits. Full suite after these: 884 tests, 850 pass, 29 skipped, 5 fail (the known no-`pwsh` tests); `test:dev-safety` 0 fail.
- **Fourth re-review (at `7b8b376`): no High or Medium; 3 Lows and 2 nits fixed.** R4-1 the address-with-password
  pattern starts only where a scheme can start, so 100k-character dotted or hyphenated runs take a few ms (timing
  test; `git+ssh`, `jdbc:postgresql`, `-postgres` still caught); R4-2 the lower-case macOS arm needs the profile
  folder in its real spelling and refuses route placeholders (`{id}`, `:id`, digits, `me`), so routes such as
  `/users/{id}/links` stay; R4-3 a path right after `_` is caught; R4-N1 `*`, `~`, `}`, `|`, curly quotes and `»` also
  close a path; R4-N2 a closing bracket after a path is kept. R4-N3 needed no change. Full suite after these: 884 tests, 850 pass, 29 skipped, 5 fail (the known no-`pwsh` tests); `test:dev-safety` 0 fail.
- **Fifth re-review (at `0c8b2f3`): no High or Medium; 2 Lows and 2 nits fixed.** R5-1 a closing mark inside a
  removed path (`DOCUME~1`, `scans(old)`, `backups[2025]`) no longer cuts the path short: the tail may hold any path
  character and only refuses one as its last, so a bracket that closes the path still stays. R5-2 the
  address-with-password pattern allows an empty user name (`redis://:password@host`) and takes the password up to the
  last `@` before a `/` or space; ordinary URLs (`https://example.com:8080/x`, `ssh://git@github.com/x`) stay. R5-N1 a
  last folder closed by `_` before a space or the end is removed whole; R5-N2 the Unix forms keep a closing `**` or
  `|`. R5-N3 needed no change. Every reported string is a test row, with new timing loops; worst probe 2 ms at 20k
  characters.
- **Sixth re-review (at `0accf31`): no High or Medium, no leak; 2 Lows and 1 nit fixed (both Lows removed too
  much).** R6-1 the address password first stops at quotes, backticks, `<>` and `|` and only falls back to the
  last-`@` rule, so JSON keys, table cells and e-mail addresses after a URL stay; a raw `"` or `|` in a password is
  still caught. R6-2 a path tail no longer ends on `.,;:!`, so `(see /home/jordan/x.md).` keeps `).` and two older
  rows now keep their comma. R6-N1 a snake_case last folder inside `_…_` emphasis is removed whole, with a linear
  form. Every reported string is a test row, with timing loops for the new shapes; worst probe 12 ms at 50k
  characters.
- **Seventh re-review (at `de9bb58`): no High or Medium; 2 Lows and 1 nit fixed.** R7-1 a quote or backtick stays
  inside an address password unless structure follows it, so `P@ss'w0rd@db` is removed whole; a raw `@` before `|`,
  `<` or `>` is named in the guide as a limit. R7-2 a spaced name before one folder and a `.`, `:`, `!` or `?` and a
  space is removed whole. R7-N1 a path that ends at the account name keeps a closer or sentence mark after it, and the
  Unix tails also refuse a final `?`. One older row now keeps its full stop. Every reported string is a test row,
  with timing loops for the new shapes; worst probe 13 ms at 100k characters.
- **Eighth re-review (at `e37eaed`): 1 Medium and 1 nit fixed.** R8-1 (regression from R7-N1) a spaced name whose first
  word ends in `.` or `,` (`J. Price`, `Dr. Who`, `Smith, John`) leaked every later word; extra name words are now
  tried before the ending check, so these names are removed whole again and the R7-N1 rows still keep their marks.
  R8-N1 the guide's raw-`@` sentence is reworded. Test rows for each shape; worst probe 13 ms at 100k characters.

## P10 routine approvals (November 10, branch `claude/project-thread-q4lf7q`, PR #153, ADR-0079, migration 50)

- What works: an owner can choose "Approve routine steps for me" when a run is set up on the Discover form: stages
  (research, model work, selection, specification freeze, build), data classes, a step limit, a money total, an end
  time and two stop conditions, confirmed as one summary. Code admits covered steps through the policy's own grant
  and records each as `covered_by_routine_policy`; a step outside the policy pauses and raises a decision that says
  why. Monitor › Approvals lists each policy with its state, use, confirmed summary and admitted steps, and offers
  Change (new summary confirmed, versioned as widened or narrowed) and Revoke. After Jordan's November 10 request,
  the owner can also turn routine approvals on for a run that is already going, and again after a revoke
  (`POST runs/{id}/routine-policy`, on Monitor › Approvals); autonomous, human-only and study runs are refused.
- Checks run (cloud container, PostgreSQL 16, no CI: no Actions minutes): `pnpm typecheck` passes; `pnpm test:db`
  879 tests, 845 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests); `pnpm format:check` passes. 12 new
  PostgreSQL tests in `tests/src/routine-policy.test.ts`. Browser walk on a throwaway database
  (`tracking/evidence/routine-approvals/`): the form refused to send until the summary was confirmed, a discovery's
  model call was admitted by the policy with no decision raised, then the policy was changed and revoked on the
  Approvals page. The Windows CI job has no local substitute and did not run.
- Not done: no stage covers claim (evidence) admission, which has no action type yet (P12); the money total sums
  stated maximum amounts, not actual spend; the Evidence, Assess and Explore pages register runs without the policy
  fields; no CLI command; no live provider call; not independently reviewed.

### P10 review fixes (November 10, same PR #153; review `reviews/PR153_P10_ROUTINE_APPROVALS_REVIEW_2026-11-10.md`, 1 Medium, 6 Low)

- M-1: mid-run turn-on decides "study run" from a `study_attempts` row or the registered run version's `config_hash`
  (plus the current record), so an editor clearing the hash on the run record no longer opens it. L-1: a build the
  policy admitted stops at its next plan request while a stop condition holds (`routineStopReason`, used by
  `buildApprovalBlockers`); the step limit does not stop an admitted build. L-2: confirming the same settings is
  recorded as `reconfirmed` (migration 50 edited in place again, still unmerged). L-3: a step the policy names but
  does not cover says why (end time passed, data class, money total). L-4: the mid-run form starts from the kinds
  of data the page has seen for the run and says other kinds still ask. L-5: Revoke asks for confirmation.
- Not done (L-6, added so P10 is not read as complete): domain scope and output scope are not part of a policy
  (website scope still comes from the evidence-site settings); evidence admission as before (P12).
- Evidence: `tracking/evidence/routine-approvals/walk-output-2026-11-10.txt` and `screens/` are the captured output
  and screenshots of the three walk scripts, run after these fixes on a throwaway database (`WALK_WS` names the
  seeded discovery workspace). L-1 is tested at `buildApprovalBlockers` with an approval record inserted by the test;
  no plan-role build was run end to end with a policy.
- Checks at `dc29506` (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` passes; `pnpm test:db` 882 tests, 848 pass,
  29 skip, 5 fail (the known no-`pwsh` wrapper tests); `pnpm format:check` passes. 15 tests in `routine-policy.test.ts`.

## Search route investigation and live test — November 10, 2026

Report: [docs/SEARCH_ROUTE_INVESTIGATION_2026-11-10.md](../docs/SEARCH_ROUTE_INVESTIGATION_2026-11-10.md);
evidence: `tracking/evidence/search-route-test-2026-11-10/`. Verdict: a separate search API is not
necessary now; evidence is still insufficient for unattended runs. Before the test no route had run
a live search: Brave is off and limited to 1-5 domains, the OpenAI plan route sends no tools, the
Codex builder has web_search disabled (keep it so), and the studio's Claude Code route runs with no
tools. Official docs say web search is supported on the Sign in with ChatGPT plan route. The earlier
[comparison report](../docs/SEARCH_API_COMPARISON_2026-11-10.md) did not assess that route; its
Tavily-first pick conflicts with the accepted October 20 "native plan search first" planning, and
its "next prompt U02" line is stale.

Jordan-approved smoke test: 3 runs of the unmodified Claude Code CLI (studio sign-in, Max plan,
WebSearch only, cap 3 calls per run) produced 9 searches and 30 candidate URLs, all present in the
search output. Each run took 63-68 s at $0 incremental spend. Two earlier attempts failed on a
stale `.oauth_refresh.lock` left by `claude auth status`; both are preserved. Then 15 fetches went
through the studio's fetch adapter, per-hop policy and extractor, outside the studio DB: 5 usable
pages; 5 HTTP 403; 3 reCAPTCHA challenge pages stored as "fetched" (F2); 2 PDFs refused or over the
limit. Stored-text quote checks passed 5/5. Fetching, not finding, is the bottleneck. The studio
routes, configuration, grants and migrations are unchanged; no ADR is adopted. Next: Jordan chooses
whether to start P12 work on challenge/low-text detection and the PDF scope, or to authorise the
small code change that tests plan-route search.

## Revision notes check and plan update (November 10, documentation only)

Checked Jordan's 25 current revision notes against main `cb12eeb`: 12 done, 7 partial, 6 not done. The status table
and five new packages (P18 collapsible options, P19 Standard/Advanced app-wide, P20 chat-guided process, P21 quick
model switch, P22 live API and GitHub checks) were added to the November 5 plan and its prompt runbook rather than a
new plan. No application code, migration, ADR, configuration, grant or live call changed; no tests were needed or run.

## ChatGPT plan route search test — November 10, 2026

Jordan asked for it at 22:19 UTC and approved the dev-connection change at 22:42 UTC. PR #157
(merged) added an opt-in `web_search` option to the plan request (`plan-responses.ts`,
`plan-service.ts`, tests `plan-web-search.test.ts`); no route, UI or workflow uses it. The test ran
through `PlanConnectionService.invoke` on the dev database only (Plus connection `4e4a7bec…`,
gpt-6-astra, purpose chat, cap 3 calls). It was refused once at admission because chat needs
`private_approved`; with Jordan's OK that data class was added for the test, then removed. The
settings are byte-identical again and chat is off (connection version 16 to 21, caps re-accepted
22:44:10Z). Results: 4 search calls, 24 candidates, all in the reported sources, 17-27 s each, $0
incremental. 0 URLs overlap with the Claude Code run. Guarded fetch: 2/15 usable (PDFs, 403s,
Reddit empty shells). Fetching remains the bottleneck; no search API is justified by these
results. See [section 13](../docs/SEARCH_ROUTE_INVESTIGATION_2026-11-10.md) and
`tracking/evidence/search-route-test-2026-11-10/plan-route/`. No ADR or migration.

## P21 current-model switch (November 10, 2026, ADR-0081, migration 51; branch `claude/project-thread-6af37w`)

- What works: a "Model" button beside the usage indicator (owners only) lists every verified model on the
  workspace's plan connections, says which tasks each is qualified for (Chat, Explore, Discover, Assess, Build),
  and switches the owner's current model. The choice is stored server-side per person and workspace
  (`model_choices`, `GET/POST /api/workspaces/:ws/model-choice`), versioned and audited; only verified models
  are accepted. Explore, Discover, Assess, Build (plan-role builder), the Chat answers setting and Qualify start
  from it unless changed on the form. A form whose task the current model is not qualified for keeps it, shows
  the reason and offers a qualified alternative as a button; it never switches quietly. A saved chat setting
  follows the switch (audited, `via: model_switch`). Runs, builds, qualifications and chat answers already
  started keep their recorded route.
- Evidence: `tests/src/model-choice.test.ts` (form rules, Build default, store: owner only, verified only,
  version conflict, audit, chat follows, earlier answer keeps its model, API route with CSRF and strict body).
  Browser walk on a throwaway database: `tracking/evidence/p21-model-switch/` (two switches move Explore,
  Discover, Assess and chat; a form pick wins locally; no page errors). The walk found and fixed a duplicate
  React key that rendered the picker many times.
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm test:db` 903 tests, 869 pass, 29 skip, 5 fail (the known
  no-`pwsh` wrapper tests); after the last web edits, `pnpm typecheck`, `pnpm format:check`, `pnpm test:dev-safety`
  (19 pass, 3 skip) and the model-choice, storage and chat-answers suites (22 pass) were rerun and pass.
- Not done: Build and Qualify not walked in a browser (fixture workspaces have no plan builders and fixture
  connections cannot be qualified; Build's default is unit-tested); no CLI command; not independently reviewed.

### P21 review fixes (November 10, same PR #161; review `/mnt/project-files/reviews/P21_MODEL_SWITCH_REVIEW_2026-11-10.md`, 0 High/Medium, 6 Low)

- L-1: Build re-defaults its builder whenever the current model arrives or changes and nothing was picked on the
  form, so a choice that loads after Build's data is still used. L-2: the first-ever switch checks the version in the
  write itself (`on conflict … where version = expected`), so of two concurrent first switches one is refused as
  `VERSION_CONFLICT` and leaves no audit row. L-3: with no current model, Build defaults to a builder qualified for
  both roles before an unqualified one. L-4: tests that a tester is refused on `/model-choice` (read and switch) and
  that a discovery started before a switch finishes on its recorded model. L-5: `model_choice` activity rows open
  Models. L-6: the picker text names Qualify. Also (on main before this PR): the Build option names the Claude plan for
  a Claude Code connection instead of always "ChatGPT plan".
- L-1 is fixed in the form's effect and was not re-walked in a browser (fixture workspaces list no plan builders).
- Checks (cloud container, PostgreSQL 16, no CI): typecheck and format pass; `pnpm test:db` 912 tests, 878 pass, 29 skip,
  5 fail (the known no-`pwsh` wrapper tests); dev-safety 19 pass, 3 skip.
- Re-review fixes: M-1, Build's choice-change effect no longer runs its reset on mount, so a lost locked builder
  still shows "Chosen plan model unavailable: choose again" (the pure rule `builderAfterChoiceChange`, whose unit
  test covers an unchanged choice keeping a lost builder; no component test). L-1: the help text under a Claude Code builder says "Claude plan". Checks: typecheck
  and format pass; `pnpm test:db` 913 tests, 879 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests).
- Second re-review Lows: L-1, when the current model is not verified on a plan connection here and nothing was
  picked, Build says so and names the model it uses instead, like Explore, Discover and Assess. L-2: the wording above.
- Third re-review Lows: that note is not shown beside "Chosen plan model unavailable: choose again" (nothing runs
  until a builder is chosen) or in a fixture workspace (Build lists no plan builders there).

## P16 runbook wording follow-up — November 11, 2026

Jordan approved a follow-up PR for the eight Low wording gaps (R1–R8) the separate prompt 05 reviewer found in
the synthetic bundle ([report](evidence/runbook-export/clean-room-2026-11-10.md), third run). Exporter template
changes in `packages/domain/src/runbook.ts`: REQUIREMENTS.md says exact cases govern over a check's general measure
(R1); contract rule 9 settles readings where neither choice refuses or refusing has no defined exit code (R5); rule
10 lets only the review-and-repair step correct an ASSUMPTIONS.md line (R2); prompt 05 keeps past task reviews as
written (R3) and states what Part 1 may change and the commit order (R4); STACK.md says the notes under a proposed
stack are binding on that stack (R7). Fixture spec changes in `runbook-fixture.ts` (R1 A1 measure, R6 README
mitigation, R8 A3 measure). Bundle regenerated; `node scripts/p16-runbook-example.mjs` verifies
it. New assertions in `tests/src/runbook-domain.test.ts`. No ADR or migration. Not re-consumed in a clean room.

Review fixes (PR #163 review; report in the project files at `reviews/P16_PR163_REVIEW_2026-11-11.md`): the "cases
govern" line appears only when a check has visible cases (L1); the STACK.md sentence now covers what a note requires,
not every suggestion, and the static-web server note says it is only a way to try the page (L2); prompt 05 Part 1 may
add an ASSUMPTIONS.md line as the contract allows (L3); prompt 05 no longer names `review/` (N1); the commit order
reads right with no findings (N2); the synthetic spec is now version 3 with a new placeholder hash, since its text
changed (N3). Re-review fixes (report `reviews/P16_PR163_REREVIEW_2026-11-11.md`): prompt 05 commits a Part 1
ASSUMPTIONS.md line with REVIEW.md (L-A) and commits the final REVIEW.md marks whenever there are findings, fixed or
not (L-B); "other cases exist that you cannot see" appears only when cases are held out (L-C); the "cases govern"
line also appears when every case is held out (N-A). Bundle hash now `8648d257…`.

## P22 live connection checks (November 10, 2026, no migration, no ADR)

Jordan's typed OK (November 10, 22:40 UTC) covers live API and GitHub tests. Added: a "Test
connection" for the metered OpenAI API key route on Models and connections (one bounded request
under its own run, grant and $0.05 run budget; closed, revoked and cancelled afterwards;
`apps/web/src/api-key-check.ts`, `api-key-check-panel.tsx`), `live_model_id` on
`GET /api/broker/status`, and a read-only GitHub pull-request checks read
(`GET …/github-repositories/{id}/checks?pr=<n>`, `pnpm cli github-checks`, a form per repository).
Owner steps: [docs/LIVE_CONNECTION_CHECKS.md](../docs/LIVE_CONNECTION_CHECKS.md). GitHub credential
(Jordan's choice): a fine-grained token limited to one owner-created private repository
`creator-agent-p22-trial`; a later trial with a repository-creating token is recorded as a follow-up.
Local checks: new loopback API test `tests/src/api-key-check-api.test.ts`, unit tests
`tests/src/web-api-key-check.test.ts`, GitHub fixture assertions in `tests/src/github.test.ts`.
Live results (tracking/INTEGRATIONS.md, "P22 live connection checks"): API key route connected
(`gpt-6-astra`, $0.00036, November 10 23:16 UTC); GitHub scoped trial succeeded (verify, branch, two
pushes, PR #1 in `creator-agent-p22-trial`, checks read); ChatGPT and Claude Code availability rechecks
passed at $0 (November 11). The dev studio now runs from `C:\dev\creator_agent_p22`
(`.creator\studio\start-dev-p22.ps1`); `creator_studio` was backed up and migrated 49 → 50.
Review of PR #160 (1 Medium, 6 Lows) fixed in the same PR: refused GitHub reads are reported as
refusals (M-1); the panel says "outcome unknown, reconcile" when no answer arrives, archives a run
record whose registration failed, and its clean-up is tested end to end through `runCheck` (L-3–L-5);
Models and connections shows each model's last availability recheck (L-6). Re-review Lows fixed: the
checks read's repository lookup keeps GitHub's real status, and a rate-limit 403 says "try again", not
"token expired". Owner clean-up: Jordan revoked the "P22 trial" connection on November 11 (01:43 UTC)
and reported the token deleted; the trial repository is his to keep or delete. Nits fixed at Jordan's
request (November 11): a secondary rate limit without `retry-after` is recognised by GitHub's message, a
read with no answer is worded as the studio's own error rather than "GitHub said", and `checksSummary`
(now in `apps/web/src/github-checks.ts`) has unit tests (`tests/src/web-github-checks.test.ts`).
Fourth re-review nits (GitHub App path, not used live): a GitHub App token the studio cannot create
locally (e.g. an unusable private key) says to check the App credential, not "try again", and a token
GitHub refuses (e.g. 422, repository removed from the installation) says so instead of "did not answer".
Fifth re-review: a 404 from the App token step is a refusal, not "no such pull request" (L-1); a 401 there
points at the App id or private key; a 5xx or a 201 without a token names the token step.

## P18 collapsible options and shorter pages (November 10, branch `claude/project-thread-d4dxg5`, no migration or ADR)

R20 and part of R12 from the [November 10 check](../docs/CREATOR_AGENT_IMPLEMENTATION_PLAN_2026-11-05.md) (the P18
row arrives with docs PR #158). Web only; no data, route, gate, scoring or API change.

- New `apps/web/src/fold.tsx` (`Fold`, `FoldAll`, `useFolds`) and `fold-state.ts` (pure rules: `foldIsOpen`,
  `chooseAll`, `firstNeeding`, `nameList`). Each item is a native `<details>`/`<summary>`, so Enter/Space and screen
  readers' expanded state work without extra code; closed content stays in the page, so typed fields keep their
  values. Open state lives in the page component, and pages stay mounted while hidden, so it lasts while the app is
  open. Expand all / Collapse all shows for lists of two or more.
- Projects › Decide: claims, alternatives, the Decide form's options and the selection history each show one line
  (alternatives: kind, title, scores, ethics and humility gates, how many choices gates block; options: chosen
  disposition, what still needs the person, blocked choices). Only the first option that needs the person
  (flagged, new, reasons written for another choice, or incomplete) opens by default; an option being edited stays
  open. The line above Record now names the options it waits on, including the new case "give a disposition, reason
  and would reverse if for N options (…)", so no reason a Record is disabled sits only inside a closed option.
- Scores and specs: the two rankings (summary: candidates, first place, gates not clear, shortlist stability), the
  selections and the open spec's task list fold; an unfrozen spec opens its tasks. Spec blockers and task-graph
  problems stay outside the fold.
- Proposals: the 15 editor sections fold (label, required, state, cited claims, first words); the first required
  section not written opens; checks and blockers stay above the sections.
- Monitor › Approvals: decision cards fold, every pending (and linked) decision is open, answered and closed ones
  fold; "cannot be approved: the target changed" shows in the summary. Routine approval policies fold (a paused one
  opens); the policy's error stays outside the fold.
- Evidence (`tracking/evidence/p18-folds/`, throwaway PostgreSQL 16 database with the four seed workspaces, 1280×900):
  page height before → after: Decide 6,480 → 3,563 px; Scores and specs 2,588 → 1,082 px (one screen); a new
  proposal with all 15 sections open 5,880 → 2,623 px collapsed. `walk.cjs` output in `walk-output-2026-11-10.txt`:
  Enter opens and Space closes an option from the keyboard; Expand/Collapse all; an emptied reason in a closed option
  shows in its summary and in "Before you can record", Record disabled; open state and the typed (empty) field kept
  after leaving for Scores and back; a freeze raised an approval whose card opened by default; empty Decide and
  Approvals show their empty messages with no Expand/Collapse buttons. Before/after screenshots in `screens/`.
- Gate: Scores and specs fits one screen. On Decide the collapsed alternatives and the collapsed options each fit in
  about one screen, but the whole page is still about four screens (problem statement, automatic assessment, the
  scoring form and "Why this response" are unchanged). Folding those is left to P19/P17.
- Not done: Decide's assumption list, Proposals' review list and the Approvals runs and standing-policy lists stay
  as they were (each is already one line per item). The decision card's `time_spent_ms` still counts from when the
  card was shown, as before; pending cards open by default, so the measure is unchanged for them. Not independently
  reviewed.
- Checks (cloud container, PostgreSQL 16, no CI: Actions has no minutes): `pnpm typecheck` and `pnpm format:check`
  pass; `pnpm test:db` 903 tests, 869 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests); `pnpm
test:dev-safety` 22 tests, 19 pass, 3 skip. New `tests/src/web-folds.test.ts` (4 tests); `web-session.test.ts`
  stubs the new `./fold.js` import of `oversight.tsx`. The Windows CI job did not run.

### P18 review fixes (November 10, same PR #162; review `reviews/P18_PR162_REVIEW_2026-11-10.md`, no High or Medium, 7 Lows)

- L-1 Decide: the option that opens by default follows what is still unreviewed (`unreviewed`, stale reasons,
  incomplete), not "changed since your decision", so after one changed option is reviewed the next one opens.
- L-2 Decide: an option's summary names each choice gates block and its first reason ("Blocked by gates: Select for
  a bounded build (…)") instead of only a count.
- L-3 Proposals: a section a check blocks (`level: blocker` for that section, e.g. no cited claim, a cited claim
  missing or no longer active) gets the attention style, shows "Written, blocked: …" and can be the section that opens.
- L-4 Decide: "Before you can record" no longer names a new, untouched option twice.
- L-5 Approvals: the question heading is inside the summary (read once; closed cards keep a heading); "expires"
  shows once.
- L-6 Proposals: section open/closed choices are held by the Proposals page (`useFoldChoices`, a new optional
  argument of `useFolds`), so a save that remounts the editor keeps them; another proposal or a new draft starts
  afresh.
- L-7 Approvals: following a link to a decision opens its card even after Collapse all.
- Evidence: `walk.cjs` re-run (output replaced): L-5 heading once inside the summary, L-7 linked card open after
  Collapse all, L-6 the opened section still open after "Save proposal"; L-2 shows in the blocked summary line.
  L-1 and L-4 need a revised alternative after a recorded selection and were checked from the code, not walked.
- Checks after the fixes (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass;
  `pnpm test:db` 910 tests, 876 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). Not re-reviewed yet.

### P18 re-review fixes (November 11, same PR #162; re-review `reviews/P18_PR162_REREVIEW_2026-11-10.md`, 3 Lows and a nit)

- R-1 Approvals: a linked decision opens on every return to the page (`useOnShow`), not only when the id changes, so
  following the same link again after closing the card opens it.
- R-2 Proposals: opening a different proposal any way (list, Decide's link, an address) clears the section choices;
  the step from a new draft to its first saved id keeps them.
- R-3 Decide: summaries name only blocks the person can clear; blocks that follow from the option's kind ("has no
  software to build", "Custom software is selected for build or validation", "not a response to recommend", "A
  failed outcome cannot be validated") stay in the dropdown. The alternatives' "N choices blocked" counts the same way.
- R-4: the L-3 entry above now says "missing or no longer active" (a stale citation is a warning, not a blocker).
- Evidence: `walk.cjs` re-run (output replaced): R-1 same link after closing opens the card; R-2 after Expand all on
  one proposal, another opened by address shows its own default (1 of 15 open); R-3 collapsed option summaries
  52/73/91/52/52 px at 1280 wide (re-review measured about 110 px each before). A second proposal for the walk was
  created through the API on the throwaway database.
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db` 910
  tests, 876 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). `web-session.test.ts` stub gains `useOnShow`.

### P18 second re-review fixes (November 11, same PR #162; `reviews/P18_PR162_REREVIEW2_2026-11-11.md`, 3 Lows and a nit)

- R2-1 Proposals: starting a new draft while another proposal is open resets the remembered proposal, so the draft's
  first save keeps the sections the person opened.
- R3-1 Decide: a choice the option's kind rules out is left out of the summary and the "N choices blocked" count,
  whatever its other reasons. N-1: the rule is now one function, `kindAllows` in `packages/contracts/src/selection.ts`,
  used by the domain's kind blocks (`packages/domain/src/selection.ts`) and by the web, instead of matching the
  domain's wording; tested in `tests/src/web-folds.test.ts`.
- R3-2 Decide: the "Blocked by gates" line groups choices by reason ("Discovery disposition: duplicate. (blocks
  validate, recommend)"), so a shared reason is written once.
- Evidence: walk re-run (output replaced). Collapsed option summaries 52/73/73/52/52 px at 1280 and 110/129/111/110/91
  px at 390 (the change-process option with a duplicate discovery went from 91 to 73 px at 1280). The revised-option
  case (ethics not assessed) and R2-1 were checked from the code; the walk data has no revised option and no option
  left to start a proposal for.
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db` 912
  tests, 878 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). Domain selection tests pass with `kindAllows`.

### P18 third re-review fixes (November 11, same PR #162; `reviews/P18_PR162_REREVIEW3_2026-11-11.md`, 1 Low and a nit)

- R4-1 Proposals: the section choices belong to one proposal or to the unsaved draft (`'draft'`). Starting a draft
  marks them as the draft's; the draft's own first save hands them to its new id; opening any other proposal,
  including a saved one picked while a draft is open, starts afresh.
- N-2 Decide: the "Blocked by gates" line uses the dropdown's labels ("Validate before building, Recommend (no new
  software)").
- Evidence: new `walk-proposal-choices.cjs` on a fresh `seed-selection` workspace (it records a second recommended
  option, approving the one selection approval through the API as the owner would on Approvals), output in
  `walk-proposal-choices-output-2026-11-11.txt`: A's opened sections survive its first save; an unsaved B draft's
  choices do not carry to A (R4-1, A shows only its default); with A open, B's draft keeps its choices over its
  first save (R2-1); A picked after B shows its default (R-2). Main walk re-run (output replaced).
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db` 912
  tests, 878 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests).

### P18 fourth re-review fixes (November 11, same PR #162; fourth re-review at `6549579`, 1 Low and a nit)

- R5-1 tracking: SESSION_HANDOFF's table no longer says P18 is "Not started", and its P18 entry now covers the review
  rounds (shared `kindAllows`, the per-proposal fold choices, Approvals opening the focused decision, how to run
  `walk-proposal-choices.cjs`, and the Decide sections left unfolded for P19/P17).
- N-3 Decide: the blocked line reads "<reason> Blocks: Validate before building, Recommend (no new software)." with no
  nested brackets.
- Merged main (P21, #161); conflicts were only in BUILD_STATUS.md and SESSION_HANDOFF.md.
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db` 919
  tests, 885 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests).

### P18 fifth re-review nits (November 11, same PR #162; `reviews/P18_PR162_REREVIEW5_2026-11-11.md`, review-clean, 2 nits)

- N-4 Decide: two blocking reasons on one option are joined with a space, not ".;".
- N-5 tracking: both status tables mark P21 merged (PR #161) and the P16 wording follow-up merged (PR #163).
- Merged main again (#163); conflicts were only in BUILD_STATUS.md and SESSION_HANDOFF.md.
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db` 919
  tests, 885 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests).

### P18 sixth re-review nit (November 11, same PR #162; `reviews/P18_PR162_REREVIEW6.md`, review-clean, 2 optional nits)

- N-6 tracking: SESSION_HANDOFF's P18 review-rounds paragraph now covers re-reviews 5 and 6. Text only; no code
  changed since `029f684`, so its checks stand. N-7 (P19 and P22 rows) is left to those threads.

## P19 Standard and Advanced (November 11, branch `claude/project-thread-xdq8er`, ADR-0082, migration 52)

- What works:
  - Each person has one Standard/Advanced choice, stored on the server (`person_preferences`, `GET`/`POST
/api/me/view-mode`, versioned). The choice follows the person to other browsers and devices. A person who
    never chose sees Standard, unless their browser held the older Discover "Show all fields" choice. The switch is
    in the sidebar, on Settings and on Discover.
  - Standard hides Launch, Workers and Study (also Maintain and Payments, Marketing and Portfolio when present) from
    the tabs and sidebar targets, with an "in Advanced" button. Their routes still open.
  - Standard folds routine fields behind a visible summary of the defaults on these forms: evidence cite, Discover,
    scorecard, humility review, spec (per task, plus data, risks and upkeep) and Start build. Each start or save on
    them shows "What will happen" first.
  - Defaults fill only routine values: scorecard checks default to "unknown", a new spec defaults to builder role,
    acceptance A1, maintainer, obligations and review interval, and a new budget defaults to "Studio budget" with
    cap 100 in fixture mode only (real budgets prefill 0.00). Defaults never add evidence, grants, qualifications or
    the private data class, and never raise a cap.
  - A "Getting started" card on Chat and Path walks a new workspace through five steps: evidence, budget, discover,
    score, choose. It can be hidden per workspace.
  - Advanced shows every tab and field with no folds. No server gate changed.
- Checks run (cloud container, PostgreSQL 16, no CI: no Actions minutes): `pnpm typecheck` passes;
  `pnpm format:check` passes; `pnpm test:db` 911 tests, 876 pass, 29 skip, 6 fail: the 5 known no-`pwsh` wrapper tests and the
  schema-number check in `storage.test.ts`, which still expected 50. That check now expects 52, and
  `storage.test.js` was rerun with 8 of 8 passing. New tests: `tests/src/view-mode.test.ts` (API and database:
  per-person storage, 401/403/409/400, other-actor isolation, concurrent saves; tab hiding; mode resolution;
  Getting started steps), plus default checks in the scorecard and spec form tests.
  - Browser walk (`tracking/evidence/p19-standard-advanced/`): a new owner in Standard went from evidence to a
    scored option, a recorded choice and a saved proposal with no Advanced click and no CLI. Advanced parity and the
    cross-browser switch were checked in a second browser. An earlier walk on a `cli seed-selection` workspace
    reached Start build, and the request stopped at the admission gate as before.
- Not done:
  - The Decide selection form and the Proposals form are not folded, because P18 (PR #162) rewrites `compare.tsx`
    and `proposals.tsx`.
  - Hiding Getting started is per browser.
  - P20 (ADR-0057/0070 amendment) not started.
  - Pre-existing 404 `problems//explanation` from the Proposals explanation panel (P18's file).
  - Not independently reviewed.
- After merging main with P21 (#161) into the branch: `pnpm typecheck` and `pnpm format:check` pass;
  `pnpm test:db` 918 tests, 884 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). The browser walk was
  rerun on a fresh database at schema 52 and passed as before.

### P19 review fixes (November 11, same PR #164; review `reviews/P19_PR164_REVIEW.md`, 1 Medium, 2 Low, 5 nits)

- M-1: Start build's "What will happen" names the builder's plan (Claude or ChatGPT) through `builderSummary` in
  `build-defaults.ts`; it said "ChatGPT plan" for a Claude Code builder after the P21 merge.
- L-1: the scorecard's "Evidence against it" and "What they do today" stay outside the Standard fold, under "What
  argues against it"; the fold's summary counts the other four checks.
- L-2: the view-choice upsert updates only the expected version, so a simultaneous first save is refused with
  `VERSION_CONFLICT` (it used to become version 2). The new race test failed before the fix and passes after it.
- Nits: N-1 three doc comments moved back to their declarations; N-2 a tab group kept in the row by its open section
  names its hidden sections ("Campaigns, Maintain in Advanced"); N-3 `Routine` opens on an error and never closes a
  fold the person opened; N-4 the budget default note shows only while the filled-in cap is untouched. N-5 (the
  provider re-indents `main.tsx`) is left as merged, as the review allows; undoing it now would only add churn
  against P18.
- Checks after the fixes and the merge of main through #163 (cloud container, PostgreSQL 16, no CI): `pnpm typecheck`
  and `pnpm format:check` pass; `pnpm test:db` 919 tests, 885 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper
  tests). The browser walk was rerun on a fresh database at schema 52 and passed; its output and screens 01–08 in
  `tracking/evidence/p19-standard-advanced/` are from that rerun.

### P19 re-review fixes (November 11, same PR #164; re-review `reviews/P19_PR164_REREVIEW.md`, 1 Low, 2 nits)

- L-A: Discover's model-access summary and the "Model access" option name the plan the connection runs on (Claude
  or ChatGPT) through `routeText` and `plansOffered` in `discover-defaults.ts`, with a test; both said "ChatGPT
  plan" for a Claude Code connection.
- N-A: the P19 status row no longer says "awaiting independent review".
- N-B: the scorecard's "Evidence against it" and "What they do today" start empty and must be answered (typing
  "unknown" is a deliberate answer); only the four routine checks start as "unknown". Applies in both views.
- Checks after the re-review fixes (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check`
  pass; `pnpm test:db` 920 tests, 886 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). The browser walk
  (which now answers the two judgment checks) was rerun on a fresh database and passed; evidence refreshed.
- Second re-review nits (`reviews/P19_PR164_REREVIEW2.md`): N-C the scorecard's "What will happen" note and N-D the
  comment above the check fields now say only the four routine checks default to "unknown". Text only; typecheck,
  format and the scorecard form tests pass.

## P20 whole process from Chat (November 11, branch `claude/project-thread-b20hlm`, ADR-0083, migration 53)

- What works:
  - Chat holds action cards for the main path: set up a budget, fetch a page, record a claim, start a discovery,
    answer a waiting decision, score an option, record a choice and save a proposal. Each asks the form's questions
    one at a time, says what it still needs, lists answers with Change, shows "What will happen" and exactly the
    requests Send makes. Standard uses P19's routine defaults; Advanced asks them too.
  - Send runs the form's own requests from the person's browser, each naming the card's `chat.action_sent` event as
    its cause. The store records done, unconfirmed, refused or "refused; part of it was recorded" (work was saved
    before the refusal) from the audit events, not from the browser's word alone. Held steps (a selection waiting for a decision) say so and offer
    "Send again with the same answers".
  - A card whose records changed (version, archived, gone, or a decision no longer waiting) is refused as stale before
    anything is sent.
  - A model answer may suggest one card (`<propose_action>`, CHAT_INSTRUCTIONS v3) with short hints only; it is a
    draft the person fills in and sends. Answering a decision is never suggested.
- Checks run (cloud container, PostgreSQL 16, no CI: no Actions minutes): `pnpm typecheck` and `pnpm format:check`
  pass; `pnpm test:db` 929 tests, 895 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). New tests:
  `chat-actions.test.ts` (HTTP flow with causation headers, retries, version conflicts, done/unconfirmed/refused,
  dismiss, cross-workspace; store roles, sender-only reports, stale by version, archive and missing record),
  `web-chat-cards.test.ts` (Standard vs Advanced, hints only prefill, discovery and approval plans checked against
  the server request schemas), a model-suggestion case in `chat-answers.test.ts`; schema check now 53.
  - Browser walk (`tracking/evidence/p20-chat-actions/`): empty fixture workspace → fetch → claim → budget →
    discovery → score → choice (held, approved from a card, sent again) → proposal, all from Chat, plus a refused
    fetch with the form's reason and a stale card. `audit-trail.txt` shows who sent each card and what it caused.
- Not done: spec freeze, build and runbook export cards; editing an earlier selection; other rubrics; resuming a send
  on another device. A model-suggested card was tested with the fake `claude`, not a live plan.
- Review fixes (November 11, review at `/mnt/project-files/reviews/P20_PR165_REVIEW.md`): M-1, L-1 to L-5 and N-1 to
  N-6 fixed as recorded in ADR-0083's review amendment. New tests: a fetch card asks about a new run (M-1), the
  study-run refusal through a card (L-4), "Send again" keeping origin and answer (L-5, in `chat-answers.test.ts`),
  `in_trail` marks (N-3), a demoted sender recording the outcome (N-4), whole-value placeholders (N-1). Migration 53
  gained `again_of` in place (unreleased).
- Re-review fixes (November 11, `/mnt/project-files/reviews/P20_PR165_REREVIEW.md`, 1 Low and 3 nits): a refusal whose
  only caused events record the refusal ends `refused`, not `partial` (L-6; tests for both); the committed walk was
  updated and re-run on a fresh `p20walk` (N-7); "Send again" on a fetch card reuses the run it registered (N-8); the
  new-run question is reworded (N-9). Second re-review clean; its two nits fixed (N-10 a lost send with only a
  refusal recorded ends `refused`; N-11 ADR-0083's provenance paragraph states the amended rule).

## P22 live connection checks (November 10, 2026, no migration, no ADR)

Jordan's typed OK (November 10, 22:40 UTC) covers live API and GitHub tests. Added: a "Test
connection" for the metered OpenAI API key route on Models and connections (one bounded request
under its own run, grant and $0.05 run budget; closed, revoked and cancelled afterwards;
`apps/web/src/api-key-check.ts`, `api-key-check-panel.tsx`), `live_model_id` on
`GET /api/broker/status`, and a read-only GitHub pull-request checks read
(`GET …/github-repositories/{id}/checks?pr=<n>`, `pnpm cli github-checks`, a form per repository).
Owner steps: [docs/LIVE_CONNECTION_CHECKS.md](../docs/LIVE_CONNECTION_CHECKS.md). GitHub credential
(Jordan's choice): a fine-grained token limited to one owner-created private repository
`creator-agent-p22-trial`; a later trial with a repository-creating token is recorded as a follow-up.
Local checks: new loopback API test `tests/src/api-key-check-api.test.ts`, unit tests
`tests/src/web-api-key-check.test.ts`, GitHub fixture assertions in `tests/src/github.test.ts`.
Live results (tracking/INTEGRATIONS.md, "P22 live connection checks"): API key route connected
(`gpt-6-astra`, $0.00036, November 10 23:16 UTC); GitHub scoped trial succeeded (verify, branch, two
pushes, PR #1 in `creator-agent-p22-trial`, checks read); ChatGPT and Claude Code availability rechecks
passed at $0 (November 11). The dev studio now runs from `C:\dev\creator_agent_p22`
(`.creator\studio\start-dev-p22.ps1`); `creator_studio` was backed up and migrated 49 → 50.
Review of PR #160 (1 Medium, 6 Lows) fixed in the same PR: refused GitHub reads are reported as
refusals (M-1); the panel says "outcome unknown, reconcile" when no answer arrives, archives a run
record whose registration failed, and its clean-up is tested end to end through `runCheck` (L-3–L-5);
Models and connections shows each model's last availability recheck (L-6). Re-review Lows fixed: the
checks read's repository lookup keeps GitHub's real status, and a rate-limit 403 says "try again", not
"token expired". Owner clean-up: Jordan revoked the "P22 trial" connection on November 11 (01:43 UTC)
and reported the token deleted; the trial repository is his to keep or delete. Nits fixed at Jordan's
request (November 11): a secondary rate limit without `retry-after` is recognised by GitHub's message, a
read with no answer is worded as the studio's own error rather than "GitHub said", and `checksSummary`
(now in `apps/web/src/github-checks.ts`) has unit tests (`tests/src/web-github-checks.test.ts`).
Fourth re-review nits (GitHub App path, not used live): a GitHub App token the studio cannot create
locally (e.g. an unusable private key) says to check the App credential, not "try again", and a token
GitHub refuses (e.g. 422, repository removed from the installation) says so instead of "did not answer".
Fifth re-review: a 404 from the App token step is a refusal, not "no such pull request" (L-1); a 401 there
points at the App id or private key; a 5xx or a 201 without a token names the token step.

- After merging main with P18 (#162): `style.css` and the tracking logs conflicted and were joined; typecheck and
  format pass; `pnpm test:db` 940 tests, 906 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). The walk now
  opens P18's one-line folds on Decide before using the option controls, as a person clicking each summary would,
  and passed on a fresh database. The Decide and Proposals forms now carry P18's folds; folding their routine fields
  under Standard is the remaining follow-up.

## P19 follow-up: Decide and Proposals in Standard (November 11, branch `claude/project-thread-qc6o5z`, no migration or ADR)

Closes P19's "not folded" item now that P18 (#162) and P19 (#164) are both on main. Web only, under ADR-0082; no
route, gate, request or data change. The rules are in `apps/web/src/decide-routine.ts`.

- What works:
  - Decide (Standard): "Record under run" folds under one line naming the run and whether it is the run that found
    the problem. The override reason folds with it only when it is empty and the choices do not need one; it stays in
    view when needed, when an earlier reason needs a look, or when one is typed (the "not recorded" note then shows
    beside it). The fold opens by itself when there is no active run. A new "What will happen" before Record lists
    the dispositions it records, the report it binds, the run, whether an override reason is recorded and the data
    class. Advanced shows the same fields open, in the order they had before.
  - Proposals (Standard): the seven required sections, "Contrary evidence" and "Decision-changing assumptions" stay
    in view (each keeps its P18 fold). The other six optional sections (background, materials, roles, timeline,
    costs, limitations) fold together under "6 more sections (optional): N written, M unknown yet"; the group opens
    when one of them is opened (Expand all included) or a check blocks one. A revision's "What changed" folds under
    its value ("Edited" by default). The review form's four marks fold under "Marks: all 4 not checked (default)" or
    their counts; verdict and comments stay in view. A new "What will happen" before Save lists the version saved,
    required and optional sections written, the "What changed" note and when checks run. Advanced keeps P18's order
    and every field open.
- Checks run (cloud container, PostgreSQL 16, no CI: no Actions minutes): `pnpm typecheck` and `pnpm format:check`
  pass; `pnpm test:db` 954 tests, 920 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests). New `tests/src/web-decide-routine.test.ts` (4 tests): an override reason folds
  only when empty and not needed; the run summary; folded proposal sections are never required sections, contrary
  evidence or assumptions; the reason and marks summaries.
  - Browser walk (`tracking/evidence/p19-decide-proposals/`, throwaway database `decidewalk` at schema 53, reviewer
    ports, `cli seed-selection`): Decide and Proposals in Standard and Advanced, a new proposal drafted and saved,
    Expand all opening the folded group. Output in `walk-output-2026-11-11.txt`, screens in `screens/`. The walk
    found the run fold opening for a moment before the first run was picked (and then staying open); it now opens
    only once the runs are loaded and none is active, and the rerun shows it closed.
- Not done: the folded override case was checked by the unit test, not in the browser (the seeded selection needs
  an override reason). The `problems//explanation` 404 on Proposals is still there (pre-existing). Not independently
  reviewed.

### P19 follow-up review fixes (November 11, same PR #166; review `reviews/PR166_DECIDE_PROPOSALS_FOLDS_REVIEW.md`, 1 Medium, 1 Low, 4 nits)

- M-1 Decide: the override reason has one place in the page, in its own fold ("Override reason: not needed for these
  choices", "needed before you can record", "review it", or the typed text with "(not needed, not recorded)"). The
  fold opens when the reason matters and never closes or moves the field, so typing into it or clearing it keeps
  focus and every keystroke. The run fold no longer holds the reason.
- L-1 Proposals: the four review marks are no longer folded; they are the reviewer's judgment.
- N-1: the optional-sections summary adds "· N blocked" when a check blocks a folded section. N-2: closing the group
  by hand closes its sections, so Expand all opens it again (`Routine` gained `onClose`). N-3: with no active run the
  run summary says "start or resume one first". N-4: "What changed" sits above "What will happen", right before Save.
- Evidence: new `walk-override.cjs` (output `walk-override-output-2026-11-11.txt`) records a selection deferring every
  option with no override reason on a fresh `seed-selection` workspace (approving once through the API), then in
  Standard: the reason loads folded; `keyboard.type("because")` keeps focus on `dec-override` with value "because";
  select-all, Backspace and "new reason" keep focus and the value; clearing keeps focus. Review marks: 4 visible,
  none in a fold. Expand all, close the group by hand, Expand all enabled and reopens it. Order before Save: "What
  changed", "What will happen", Save. `walk.cjs` re-run (output replaced).
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db`
  954 tests, 919 pass, 29 skip, 6 fail: the 5 known no-`pwsh` wrapper tests and one `tester-accounts` test that lost
  its database connection (`ECONNRESET`) while the browser walk ran against the same server; rerun alone it passed
  2 of 2, twice. No code it covers changed.

### P19 follow-up re-review fixes (November 11, same PR #166; `reviews/PR166_DECIDE_PROPOSALS_FOLDS_REREVIEW.md`, 1 Low, 1 nit)

- L-A Proposals: a section's own fold toggling no longer reaches the group's close handler (`Routine` ignores toggles
  from nested `<details>`), and Expand all reopens the group even while a blocked section keeps it marked open
  (`FoldAll` gained `onExpand`, `Routine` gained `reopen`).
- N-A: `walk.cjs` finds the "What changed" fold in its new place (output replaced).
- Evidence: `walk-override.cjs` gained a blocked folded section (Background cites a claim that is then archived):
  summary "· 1 blocked"; closed by hand, then Expand all opens the group with all 6 sections; closed and Expand all
  again, the same. Output replaced.
- Checks (cloud container, PostgreSQL 16, no CI): `pnpm typecheck` and `pnpm format:check` pass; `pnpm test:db`
  954 tests, 920 pass, 29 skip, 5 fail (the known no-`pwsh` wrapper tests).

## Drop anywhere fix (November 22, 2026)

- Jordan found that dropping files on the studio did nothing. Cause: the installed app's studio window kept Tauri's
  default native drag-and-drop handler, which on Windows (WebView2) swallows the page's HTML5 drop events. Fix:
  `disable_drag_drop_handler()` on the studio window; the drop overlay also catches pointer events so a drop over a
  preview frame reaches the studio, and hides on mouse movement, a click, Escape or blur so a cancelled drag cannot
  leave it blocking clicks. Recorded in `tracking/DECISIONS.md` (November 22 entry, no ADR, no migration).
- Checks (cloud container, no CI): `cargo check --target x86_64-pc-windows-msvc` and `cargo fmt --check` for the
  desktop crate pass. Browser walk `tracking/evidence/drop-anywhere-2026-11-22/walk.mjs` (output `walk.txt`) uses
  Chromium's real drag input on a throwaway database: a drop over an embedded frame uploads, and a cancelled drag's
  overlay goes on mouse move or Escape; the same walk fails with main's overlay and handler. `pnpm typecheck` and
  `pnpm format:check` pass. `pnpm test:db` (main merged, PostgreSQL 16): 1547 tests, 1510 pass, 32 skip, 5 fail (the
  known no-`pwsh` wrapper tests); no test file covers the drop component, so the later review fix is covered by the walk.
- Not yet seen: a real file drag onto the installed app on Windows. That needs a build from this branch on Jordan's
  PC (or the next release, 0.1.9 or higher).
