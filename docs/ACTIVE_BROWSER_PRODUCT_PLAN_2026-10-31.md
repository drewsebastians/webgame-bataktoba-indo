# Active Browser Product Plan — 2026-11-28

## Product boundary

Batak Toba Play remains a desktop and mobile browser website. Native applications are out of scope. Source discovery and website engineering continue in parallel. Audio, pronunciation, and culture-themed enhancements are not current priorities.

## Readiness states

Readiness is reported independently:

- ENGINEERING_READY: browser product, accessibility, privacy/security, PWA, build, and automated verification.
- DATA_READY: source-specific permission, provenance, independent evidence, deduplication, and conflict/quality checks.
- PUBLICATION_READY: verified authority to publish both learner content and its associated metadata.
- LEARNING_READY: sufficient reviewed, disambiguated, topic-mapped, game-eligible content for a coherent learner flow.
- MONETIZATION_READY: deferred until substantive public learning content and applicable operational requirements are met.

A successful build or deployment proves engineering behavior only. It does not imply the other readiness states.

## Website engineering track

Continue independently of corpus readiness:

1. Responsive UX for narrow mobile layouts and desktop browsers.
2. Lesson flow, quiz, flashcards, dictionary, mistake review, spaced repetition, and 5–10 minute sessions.
3. Accessibility, keyboard and touch behavior, performance, privacy/security, PWA/offline behavior, and automated browser coverage.
4. Use synthetic fixtures isolated from production. Keep fixture markers out of the public artifact.
5. Verify exact-head CI, generated artifact, source/build isolation, provider build result, and direct live response separately.

## Data boundary and adapter

The public website has no automatic feed from restricted research locations. Keep source data and source-specific metadata in their approved private location unless publication permission is explicitly verified.

Any future adapter must fail closed on schema or rights errors. It must preserve alternatives, resolve sense ambiguity, map topics, retain provenance, and assign eligibility separately for each game. Missing rights, provenance, or required quality evidence blocks that item. Automated checks never assert HUMAN_REVIEWED; a documented human inspection is required for that status.

## Current public content state

Published learner pools and lessons remain empty. Topic pages remain noindex. Synthetic fixtures do not count toward DATA_READY, PUBLICATION_READY, or LEARNING_READY.

## Resume priorities

- Website: continue responsive flow, accessibility, PWA, privacy/security, performance, and browser regressions with isolated synthetic fixtures.
- Data: continue source discovery in the private workflow without transferring records or metadata into this repository.
- Checkpoint: update STATUS.md, HANDOFF.md, MASTER_EXECUTION_PLAN.md, and WORK_QUEUE.csv with exact commit, exact-head and post-main CI, deployment evidence, readiness, and the next independent tasks.
