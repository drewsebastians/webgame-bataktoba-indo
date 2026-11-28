# Batak Toba Play — Status

## Latest verified checkpoint — 2026-11-28

- Public main: dbcda2426cb90b520d5c2f7f233e5075fe19076a; tree: f59a5b7bb4dfbba6e10f0ac0bb2fd2d9224a8715.
- PR #248 merged the accessible labels for game setup control groups and a 320 px regression. PR #249 recorded the checkpoint and merged after exact-head Verify #46173685552 passed.
- Current-main Verify #46174597161 passed the full verification job: 100 Playwright browser tests, build and drift checks, accessibility checks, and Lighthouse checks on 12 mobile/desktop profiles. Lighthouse performance scored 97–100 and accessibility scored 100 on those profiles.
- A2 responsive/session acceptance and A3 accessibility/security/performance/PWA acceptance are complete for the current tested scope. Browser coverage includes the five-minute lesson → quiz → mistake review → spaced repetition → dictionary path, a 320 px version, dictionary sense alternatives, flashcard reviews, keyboard/touch flows, security headers, offline fallbacks, and synthetic-fixture isolation.
- Cloudflare reported provider build success for PR #249 head bb10060d, build 1d0db140-91ee-4882-9539-d922cfd88ceb. This is provider evidence only; production live response identity remains NOT_VERIFIED.
- Public issue #2 is closed; no open public PRs were present at the latest refresh.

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

1. Keep the completed A2/A3 browser acceptance green. Add isolated synthetic tests when a new responsive, accessibility, privacy/security, performance, or offline gap is found.
2. Keep the public dataset empty and topic pages noindex until rights, quality, provenance, and learning gates pass.
3. Continue data discovery only in the approved private workflow; transfer nothing without verified publication permission.
4. Revisit direct live response verification only through a supported readback method; do not infer it from a build result.
