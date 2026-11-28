# Batak Toba Play — Handoff

## Resume from current public state

The public browser app remains an empty-state product while engineering continues. Main before the active exposure cleanup was 9948b2047980a7e6516739001efac101ecc9039c, tree f529d2ab8e17d5bba87382e3949f2dcca0b3ae4e. PR #245 is merged and its exact-head Verify passed; the main workflow and direct live readback must be checked independently.

The active change sanitizes source-specific metadata and examples in the current public tree, keeps published pools and lessons empty, empties the public source registry, and adds regression coverage. Do not copy restricted source data or metadata into this repository without verified publication permission.

## Next actions

1. Verify the branch base and head against current GitHub refs before writing.
2. Run publication-boundary tests and the complete verification workflow.
3. Open a PR and require exact-head CI success before merging with the expected head SHA.
4. Verify post-main CI, provider build, and direct live response separately.
5. Update STATUS.md, HANDOFF.md, MASTER_EXECUTION_PLAN.md, and WORK_QUEUE.csv with exact Web commit/run evidence and readiness states.
6. Continue responsive UX, quiz/lesson flow, flashcards, dictionary, mistake review, spaced repetition, 5–10 minute sessions, accessibility, privacy/security, performance, PWA/offline, and browser testing with isolated synthetic fixtures.
7. Continue source discovery only in the approved restricted workflow. Public readiness remains DATA_READY=NO, PUBLICATION_READY=NO, LEARNING_READY=NO, and MONETIZATION_READY=DEFERRED.

## Evidence limits

A passing build or provider check is not proof of live response identity. Historical reports document earlier Git and deployment exposure; no history rewrite or old-deployment purge is implied.
