# Master Execution Plan — Batak Toba Play

## Guardrails

- Product target: desktop and mobile browser website; no native app work.
- Continue website engineering and restricted source discovery in parallel.
- Keep the public learner state empty and topic pages noindex until quality and rights gates pass.
- Keep restricted source data and metadata in their approved private location.
- Never fabricate translations, assert HUMAN_REVIEWED without documented human inspection, or claim rights clearance without evidence.
- Report ENGINEERING_READY, DATA_READY, PUBLICATION_READY, LEARNING_READY, and MONETIZATION_READY separately.

## P0 — Public-tree exposure cleanup

- Remove unnecessary source-specific identifiers, fingerprints, derivation notes, and language examples from current public files.
- Keep the public source registry empty and all published learner/lesson arrays empty.
- Add tests that guard empty pools, public-source metadata, noindex topics, and generic source-page content.
- Run full verification and dist drift checks. Merge only after exact-head CI passes; then verify post-main CI, provider result, and direct live response independently.
- Do not rewrite Git history or claim that old deployments are purged.

## P0 — Browser engineering

Continue responsive UX, lesson and quiz flow, flashcards, dictionary, mistake review, spaced repetition, 5–10 minute sessions, accessibility, performance, privacy/security, and PWA/offline behavior. Use isolated synthetic fixtures; keep their markers out of production assets.

Preserve the fail-closed adapter contract: schema validation, explicit alternatives, sense disambiguation, topic mapping, provenance, and per-game eligibility. Missing required evidence or rights blocks an item.

## P1 — Restricted data work

Continue source discovery in the approved private workflow. Prioritize non-Bible Batak Toba sources relevant to numbers, greetings, and family, then expand as needed. Keep source metadata, evidence, rights assessments, and records private unless publication of each is verified.

## Readiness and completion

- ENGINEERING_READY: based on code, automated tests, artifact isolation, and provider verification.
- DATA_READY: requires permitted, reproducible data and verified provenance/quality.
- PUBLICATION_READY: requires verified authority for the content and associated metadata.
- LEARNING_READY: requires sufficient disambiguated, human-reviewed where claimed, topic-mapped, game-eligible records.
- MONETIZATION_READY: deferred until public learning value and operational requirements are met.

A successful build or deployment does not establish data, publication, learning, or monetization readiness.
