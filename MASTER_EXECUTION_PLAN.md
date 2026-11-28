# Master Execution Plan — Batak Toba Play

## Guardrails

- Product target is a desktop and mobile browser website, not a native app.
- Website engineering and private source discovery proceed in parallel.
- Keep learner pools and lessons empty, and topic pages noindex, until quality, provenance, and rights gates pass.
- Keep restricted source data and metadata in the approved private location.
- Do not fabricate translations, assert HUMAN_REVIEWED without documented human inspection, or claim rights clearance without evidence.
- Report ENGINEERING_READY, DATA_READY, PUBLICATION_READY, LEARNING_READY, and MONETIZATION_READY separately.

## Latest verified checkpoint — 2026-11-28

- Public `main`: `792cd7b1fe760eadf3e87a2c0786c7f9dc3b2d44`; tree `91fa21429840cd37d3259db7b2fe69aa0e3b4f61`.
- PR #248 added accessible names for game setup groups and a browser regression for group names, control counts, and the 320 px layout. Exact-head Verify #46172607135 and post-main Verify #46173168475 passed.
- Cloudflare reported a successful provider build for commit `3cb9fe8e`, build `c32f80ff-7306-40b6-b1bf-1634d12cb091`. Production live response identity remains NOT_VERIFIED.
- The public learning pools, lessons, and source registry remain empty; topic pages remain noindex.

## P0 — Current-tree privacy boundary

PR #246 removed unnecessary source-specific metadata and linguistic examples from the current public tree; PR #247 recorded the cleanup checkpoint. Do not rewrite Git history or claim old deployments/caches were purged. Keep the public data boundary empty until rights and quality gates pass.

## P0 — Browser engineering

Continue responsive desktop/mobile UX, lesson and quiz flow, flashcards, dictionary, mistake review, spaced repetition, 5–10 minute sessions, accessibility, performance, privacy/security, and PWA/offline behavior. PR #248 improves accessible naming in game setup. Use isolated synthetic fixtures and keep test markers out of production assets. Preserve fail-closed schema, alternatives, sense, topic, provenance, and per-game eligibility checks.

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
