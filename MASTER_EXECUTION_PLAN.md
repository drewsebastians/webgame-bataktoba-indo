# Master Execution Plan — Batak Toba Play

## Guardrails

- Product target is a desktop and mobile browser website, not a native app.
- Website engineering and private source discovery proceed in parallel.
- Keep learner pools and lessons empty, and topic pages noindex, until quality, provenance, and rights gates pass.
- Keep restricted source data and metadata in the approved private location.
- Do not fabricate translations, assert HUMAN_REVIEWED without documented human inspection, or claim rights clearance without evidence.
- Report ENGINEERING_READY, DATA_READY, PUBLICATION_READY, LEARNING_READY, and MONETIZATION_READY separately.

## P0 — Current-tree privacy cleanup

Completed in PR #246. Main is 330733209f615bb85c9212d6e6b2d09a1aab8569 / tree 9825ba6ada88e98573c5a478af2fef763bcf4804. Exact-head Verify #46170121251 and post-main Verify #46170589288 succeeded. The public source registry is empty, publication pools and lessons are empty, and topic pages remain noindex. Git history and earlier deployments were not rewritten or purged.

## P0 — Browser engineering

Continue responsive UX, lesson/quiz flow, flashcards, dictionary, mistake review, spaced repetition, 5–10 minute sessions, accessibility, performance, privacy/security, and PWA/offline behavior. Use isolated synthetic fixtures and keep test markers out of production assets. Preserve the fail-closed adapter contract for schema, alternatives, sense, topic, provenance, and per-game eligibility.

## P1 — Private data work

Continue source discovery in the approved private workflow. Prioritize non-Bible Batak Toba sources relevant to numbers, greetings, and family, then expand to other game needs. Keep source metadata, evidence, rights assessments, and records private unless publication is verified for each use.

## Deployment verification

Cloudflare reported a successful provider build for PR head f051c104. Direct live response identity is NOT_VERIFIED because available readback tools could not return the page. Do not treat the PR build as proof of the production artifact.

## Readiness

- ENGINEERING_READY: YES for merged code and verified CI artifact.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: DEFERRED.

A successful build or deployment does not establish data, publication, learning, or monetization readiness.
