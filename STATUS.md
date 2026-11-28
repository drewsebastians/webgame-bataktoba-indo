# Batak Toba Play — Status

## Latest verified checkpoint — 2026-11-28

- Public `main`: `792cd7b1fe760eadf3e87a2c0786c7f9dc3b2d44`; tree `91fa21429840cd37d3259db7b2fe69aa0e3b4f61`.
- PR #248 merged from expected head `3cb9fe8e8d8982023aab9207c666ddc2b6c87239`. It gives the game setup's mode and session-size control groups accessible names and adds a browser regression for those names, control counts, and the 320 px layout.
- Exact-head Verify #46172607135 passed. Post-merge Verify #46173168475 passed on current `main`.
- Cloudflare reported deployment success for commit `3cb9fe8e`, provider build `c32f80ff-7306-40b6-b1bf-1634d12cb091`. This confirms the provider build only; production live response identity remains NOT_VERIFIED.
- Local checks on the PR worktree also passed: site/governance check, 252/252 unit tests, production build, performance budget, end-to-end browser suite, and committed-dist drift check.
- Prior privacy cleanup remains current-tree only. PR #246 removed unnecessary source-specific metadata and linguistic examples; PR #247 recorded the cleanup checkpoint. No Git history rewrite or prior-deployment purge is claimed.

## Public content state

- Published words, phrases, sentences, learning items, and lessons: 0.
- Topic pools: 0; topic pages remain noindex.
- Public source registry: empty.
- No restricted source records or metadata are included in the current public tree.

## Readiness

- ENGINEERING_READY: YES for the merged code and verified CI artifact.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: DEFERRED.

## Historical exposure

The current-tree cleanup does not rewrite Git history, delete old refs, or claim that earlier deployments and cached artifacts were purged. Direct live artifact identity remains NOT_VERIFIED.

## Resume

1. Continue responsive desktop/mobile browser flows, lesson/game experience, accessibility, privacy/security, performance, and PWA/offline improvements using isolated synthetic fixtures.
2. Keep the public dataset empty and topic pages noindex until rights, quality, provenance, and learning gates pass.
3. Continue data discovery only in the approved private workflow; transfer nothing without verified publication permission.
4. Revisit direct live response verification only through a supported readback method; do not infer it from a build result.
