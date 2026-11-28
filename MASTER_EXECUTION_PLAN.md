# Master Execution Plan — Batak Toba Play

## Guardrails

- Product target is a desktop and mobile browser website, not a native app.
- Website engineering and private source discovery proceed in parallel.
- Keep learner pools and lessons empty, and topic pages noindex, until quality, provenance, and rights gates pass.
- Keep restricted source data and metadata in the approved private location.
- Do not fabricate translations, assert HUMAN_REVIEWED without documented human inspection, or claim rights clearance without evidence.
- Report ENGINEERING_READY, DATA_READY, PUBLICATION_READY, LEARNING_READY, and MONETIZATION_READY separately.

## Latest verified checkpoint — 2026-11-28

- Public main: dbcda2426cb90b520d5c2f7f233e5075fe19076a; tree f59a5b7bb4dfbba6e10f0ac0bb2fd2d9224a8715.
- PR #248 merged accessible names for the game mode/session-size groups and a browser regression at 320 px. PR #249 recorded the checkpoint. Exact-head Verify #46173685552 and current-main Verify #46174597161 passed.
- Current-main CI ran 100 Playwright browser tests, build and drift checks, accessibility checks, and 12 Lighthouse mobile/desktop profiles. Lighthouse performance scored 97–100; accessibility scored 100.
- A2 responsive/browser-session acceptance and A3 accessibility/privacy-security/performance/PWA acceptance passed for the current tested scope. Synthetic flows cover lesson → quiz → mistake review → spaced repetition → dictionary, flashcards, keyboard/touch controls, 320/640 px layouts, offline fallback and fixture isolation.
- Cloudflare reported a successful provider build for PR #249 head bb10060d, build 1d0db140-91ee-4882-9539-d922cfd88ceb. Direct production response identity remains NOT_VERIFIED.
- Public learning pools and lessons remain empty, the public source registry is empty, and topic routes remain noindex. Issue #2 is closed and no open PRs were present at refresh.

## P0 — Current-tree privacy boundary

PR #246 removed unnecessary source-specific metadata and linguistic examples from the current public tree; PR #247 recorded the cleanup checkpoint. Do not rewrite Git history or claim old deployments/caches were purged. Keep the public data boundary empty until rights and quality gates pass.

## P0 — Browser engineering

Current A2 responsive/session and A3 accessibility/privacy-security/performance/PWA acceptance passed on current main. Keep the 5–10 minute lesson/quiz/review/dictionary flows, flashcards, keyboard/touch controls, offline paths, and synthetic-fixture isolation covered in CI. Preserve the fail-closed adapter checks for schema, alternatives, sense, topic, provenance, and per-game eligibility; keep test markers out of production assets.

## P1 — Private data work

Continue non-Bible Batak Toba discovery for numbers, greetings, and family in the private workflow. Track source identity, rights, provenance, independence, conflicts, topic coverage, and per-game eligibility. Do not transfer metadata or content to this public repository without verified publication permission.

## Deployment verification

Provider build success and direct live response are separate evidence. Direct live response identity remains NOT_VERIFIED until a supported readback confirms the deployed artifact.

## Readiness

- ENGINEERING_READY: YES for merged code and verified CI artifact.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: DEFERRED.

A successful build or deployment does not establish data, publication, learning, or monetization readiness.
