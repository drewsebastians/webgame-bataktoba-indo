# Batak Toba Play — Handoff

## Current checkpoint

Validated web code checkpoint: main `1680127fa587613eb2c294c00d5803df87078b27`, tree `080571d5bf7ebad858ca613cceb9007ac2951581`. PR #250 recorded the checkpoint from head `0d2ec69c2b910e00b23fcf3fc1221c337b74e590`; exact-head Verify #46176815635 and post-merge main Verify #46177371510 passed.

The main run passed 100 Playwright tests, build/drift and smoke checks, axe accessibility checks, and 12 Lighthouse mobile/desktop profiles (performance 97–100; accessibility 100). It uploaded the verified public site artifact. Cloudflare reported a successful provider production build for PR #250 commit `0d2ec69c`, build `492ee2ca-3c20-4263-aab0-e2ee96658227`; a direct readback proving which artifact is served remains NOT_VERIFIED.

## Current public state

Learning pools, lessons, and source registry are empty; topic routes remain noindex. Synthetic fixtures are isolated from production. This checkpoint did not add corpus records or private metadata. Historical Git/deployment exposure is not purged or rewritten.

Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

## Resume

1. Keep the verified A2/A3 acceptance green and add engineering work when a concrete responsive, accessibility, privacy/security, performance, PWA/offline, or session-flow gap is found.
2. Keep browser automation on synthetic fixtures; preserve fail-closed schema, alternatives, sense, topic, provenance, rights/release, and per-game eligibility checks.
3. Continue discovery and rights/provenance work only in the private Engine. Keep public pools empty until publication gates pass.
4. O1 (direct live artifact identity) remains blocked on supported live response readback; provider build success alone is not that evidence.
