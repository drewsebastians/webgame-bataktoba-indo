## Latest verified checkpoint — 2026-11-30

- Reverified public repository visibility and remote `main`: `31b7778df033914b7a63f138c4999fffce11c38d` / tree `06c5a01b4d34627868778676ca7753a979a8bb33`. No open PRs; public Issue #2 is closed.
- Latest `Verify` run #46281110498 on this exact `main` succeeded. It passed 252 Node tests, 100 Playwright tests, site/build/smoke/axe/Lighthouse checks, committed-dist drift, and artifact upload. Twelve Lighthouse profiles scored 97–100 performance and 100 accessibility.
- Artifact `verified-public-site-dist-46281110498` (ID 15317644728) has SHA-256 `d6cb26e1e3760d4adda3a58947dd39f6143908d7067bcff7812c033d1d863bdf`, matching GitHub's artifact digest. It contains the public `dist`; published learner pools and lessons remain empty, and no restricted Engine metadata or synthetic fixture content was added.
- Cloudflare Workers Builds check #141403416584 succeeded for this `main`: build `3bcb57fb-c828-4db7-a417-611475977b29`, version `35df3402-4b2a-4bfd-92ce-e98f924fbd47`.
- A direct GET to `https://webgame-bataktoba-indo.pages.dev/` from this environment returned HTTP 503 with an upstream connection failure. This readback does not establish the served artifact identity; keep it `NOT_VERIFIED` and do not infer live availability from CI or provider checks.
- Existing browser coverage includes the 320px layout and synthetic lesson, quiz, flashcard, dictionary, mistake-review, spaced-review, keyboard/touch, accessibility, privacy/security, performance, and offline paths. No new concrete product gap was found in this pass, so no application code changed.

### Readiness

ENGINEERING_READY=YES for tested browser code and verified CI artifact; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

### Resume

1. Continue browser work when a new, concrete UX, accessibility, privacy/security, performance, keyboard/touch, or PWA gap is identified.
2. Keep synthetic fixtures isolated and preserve the fail-closed schema, alternatives, sense, topic, provenance, rights/release, and per-game eligibility gates.
3. Keep O1 open; retry direct live readback only through a supported response path that can identify served content.
4. Continue non-Bible `bbc` metadata discovery and rights/storage checks only in the private Engine; keep public pools empty and empty topic routes noindex.
---

# Master Execution Plan — Batak Toba Play

## Guardrails

- Product target is a desktop/mobile browser website, not a native app.
- Website engineering and private source discovery proceed independently.
- Keep learner pools empty and empty topic routes noindex until quality, provenance, and rights gates pass.
- Keep restricted source data and metadata in its approved private location.
- Do not fabricate translations, claim HUMAN_REVIEWED without documented human inspection, or claim rights clearance without evidence.
- Report ENGINEERING_READY, DATA_READY, PUBLICATION_READY, LEARNING_READY, and MONETIZATION_READY separately.

## Latest verified checkpoint — 2026-11-29

- Public `main`: `944f5b17abc86092b72f5ff0f695ddb71d9d32fc` / tree `599b1f554d88c972aa8585aa20464cf80bebc48b`; no open PRs. PR #251 merged at this main from head `6edf002de9948522f0abf222b009a4f0599733f3`.
- Exact-head Verify #46178221779 and post-merge main Verify #46178589900 succeeded. Main run passed 252 Node tests, 100 Playwright tests, site/build/smoke checks, axe, 12 Lighthouse profiles (performance 96–100; accessibility 100), dist-drift, and public artifact upload.
- Artifact `verified-public-site-dist-46178589900` (ID 15276404214) SHA-256 `88a2dc8e98299773deb9b71c9171bc37560827f82af50b361dcd14acb70e01e6` matches GitHub's digest. It contains only the generated 58-file `dist`; public learning pools/lessons remain empty and no tested fixture markers or B24 metadata identifiers were found.
- Cloudflare provider build passed: `3063c4a6-409b-499c-9681-14d315ab9c63`, version `f23715a9-af70-41eb-b29b-32d2403dcb47`. Direct live artifact identity remains `NOT_VERIFIED`.

## P0 — Public privacy and publication boundary

Keep the source registry and published learner/lesson pools empty; keep zero-pool topic routes noindex. Do not rewrite history or claim old deployments/caches were purged. Transfer no private content or source-specific metadata.

## Browser engineering

The current A2 responsive/session and A3 accessibility/privacy/security/performance/PWA checks pass for their tested scope. Maintain isolated synthetic fixtures and fail-closed adapter validation for schema, alternatives, sense, topic mapping, provenance, rights/release, and eligibility per game. Add regressions only for concrete gaps.

## Active queue

1. O1: establish served artifact identity using a supported direct response readback. The provider build and CI artifact are verified separately; live identity is not.
2. Continue website feature work when a specific uncompleted gap is identified; do not wait for corpus data.
3. Continue non-Bible `bbc` metadata discovery and rights/storage checks in the private Engine.

## Readiness

- ENGINEERING_READY: YES for current browser code and verified CI artifact.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: DEFERRED.

A successful build, provider deployment, or artifact upload does not establish direct live identity, data, publication, learning, or monetization readiness.
