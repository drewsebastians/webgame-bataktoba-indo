## Latest verified checkpoint — 2026-11-29 (PR #252 post-CI)

- Public repository; main checkpoint PR #252 is merged at bcd57bb8adb988c6bd2e65f36b629c66f11150db / tree 95bd3c50ae696e96e3acef0f15fc17cef690d6ab. The application-code lineage remains PR #251 merged at 944f5b17abc86092b72f5ff0f695ddb71d9d32fc.
- PR #252 was documentation-only, from head 7b88615eb4c2aa45a344d33e261743fb6d94e06b. Exact-head Verify #46277138349 and post-merge main Verify #46277718425 succeeded.
- Post-merge Verify #46277718425 passed 252 Node tests, 100 Playwright tests, full site/build/smoke/axe/Lighthouse checks, committed-dist drift, and public artifact upload. Twelve mobile/desktop Lighthouse profiles scored 97–100 performance and 100 accessibility.
- Current CI artifact: verified-public-site-dist-46277718425, artifact ID 15316522782. Its 58-file ZIP SHA-256 9cd66226fe8d0514a37ab724db12c06d9ed22137d117117c79a19d8420b5a2d0 matches GitHub's artifact digest. It contains generated dist only; published learning-items, word-pairs, phrase-pairs, and sample-sentences JSON pools are empty. Scan found no B24 private metadata IDs or fixture payload. One bundled JavaScript comment names the test-only tests/fixtures directory; no fixture files/data were included.
- The Workers Builds check on bcd57bb8adb988c6bd2e65f36b629c66f11150db succeeded: build 08353a5e-9fdd-4173-ac5c-93cd48aceaca, version 5f1ef30a-3305-4323-8137-5e2a7313e2c9. Provider build success and CI artifact verification do not establish the bytes served by the public endpoint. Direct live response/artifact identity remains NOT_VERIFIED.
- Public words, phrases, sentences, lessons and source registry remain empty; topic pools are 0 and empty topic routes remain noindex. No restricted Engine metadata or synthetic fixture data was published. Git history and old deployments/caches were not rewritten or claimed purged.

### Readiness

ENGINEERING_READY=YES for tested browser code and verified CI artifact; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

### Resume

1. Keep A2/A3 browser coverage green and continue website work independently of data, adding regressions only for concrete gaps.
2. Keep automated browser fixtures isolated from production and preserve fail-closed schema, alternatives, sense, topic, provenance, rights/release, and game-eligibility gates.
3. Keep O1 open until a supported direct response readback establishes served-artifact identity; do not infer it from provider build or uploaded artifact.
4. Continue source discovery only in the private Engine; keep public pools empty and empty topic routes noindex.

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
