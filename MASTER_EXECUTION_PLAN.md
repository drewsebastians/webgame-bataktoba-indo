## Latest verified checkpoint — 2026-11-30

- Reverified the PUBLIC repository, current main, open PRs, Issue #2, workflows, artifacts, and Cloudflare check. Issue #2 is closed; no PRs are open after PR #254 merged.
- PR #254 was a documentation-only checkpoint refresh. It merged from exact head 651ea84c043d3c71ce106dde12eb3db177015d19 as main 0764513b7d466fcdb4c139fa33a5693305e60111 / tree 322e1f6984edf1ac830699187c874ad60da445fb. Exact-head Verify #46344100136 and post-merge main Verify #46345575436 succeeded; the post-merge run passed the full unit, build, browser, axe, Lighthouse, and committed-dist verification workflow.
- Post-merge public artifact: verified-public-site-dist-46345575436 (ID 15343869297), SHA-256 ca697eb7760bb711bc406955202b3746fd25c731b6054d1e67f185fb6a370080. Lighthouse reports artifact 15343988440. Cloudflare Workers Build check #141607170102 succeeded for this exact main: build 8383b91b-8532-4022-960a-260fe92fd499, version aee62de0-4d39-4725-a6c0-df121dab73a4.
- A direct GET to https://webgame-bataktoba-indo.pages.dev/ returned HTTP 503 from this environment. No live page identity was obtained; keep it NOT_VERIFIED and do not infer the served artifact from CI or provider status.
- Existing browser coverage exercises 320px layout and synthetic lesson, quiz, flashcards, dictionary, mistake review, spaced review, keyboard/touch, accessibility, privacy/security, performance, and offline paths. No new concrete product gap was found. No application code or production content changed, and no private Engine metadata or synthetic fixture content was transferred. Public learner pools and lessons remain empty.

### Readiness

ENGINEERING_READY=YES for tested browser code and verified CI artifact; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

### Resume

1. Continue browser work when a concrete UX, accessibility, privacy/security, performance, keyboard/touch, or PWA gap is identified.
2. Keep synthetic fixtures isolated and preserve fail-closed schema, alternatives, sense, topic, provenance, rights/release, and per-game eligibility gates.
3. Keep O1 open and preserve NOT_VERIFIED until a supported direct response readback identifies served content.
4. Continue non-Bible bbc metadata discovery and rights/storage checks only in the private Engine; keep public pools empty and empty topic routes noindex.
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
