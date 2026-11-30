# Progress Log — Public Webgame

## 2026-11-30 — PR #254 post-merge verification

- Rechecked PUBLIC main at 0764513b7d466fcdb4c139fa33a5693305e60111 / tree 322e1f6984edf1ac830699187c874ad60da445fb; Issue #2 is closed and there are no open PRs.
- PR #254 merged from exact head 651ea84c043d3c71ce106dde12eb3db177015d19. Exact-head Verify #46344100136 and post-merge Verify #46345575436 passed the full unit, build, browser, axe, Lighthouse, committed-dist drift, and artifact workflow.
- Post-merge artifact 15343869297 (verified-public-site-dist-46345575436) SHA-256 ca697eb7760bb711bc406955202b3746fd25c731b6054d1e67f185fb6a370080; Lighthouse artifact 15343988440. Cloudflare Workers Build #141607170102 succeeded (build 8383b91b-8532-4022-960a-260fe92fd499; version aee62de0-4d39-4725-a6c0-df121dab73a4).
- Direct GET to Pages default URL returned HTTP 503 from this environment; served content identity remains NOT_VERIFIED. No availability or artifact-identity claim is inferred from that response.
- No new browser-product gap was found in the reviewed coverage. PR #254 changed documentation only; application code, public learner content, and private Engine metadata were unchanged. Readiness remains ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

## 2026-11-29 — PR #251 post-merge verification

- Reverified the public repository, current `main` and tree, open PRs, Issue #2, latest Verify run, artifacts, and Cloudflare check.
- PR #251 merged at main `944f5b17abc86092b72f5ff0f695ddb71d9d32fc` / tree `599b1f554d88c972aa8585aa20464cf80bebc48b`. Exact-head #46178221779 and post-merge #46178589900 passed.
- The post-merge run passed 252 Node tests, 100 Playwright tests, site/build/smoke checks, axe, 12 Lighthouse profiles (performance 96–100; accessibility 100), dist-drift and artifact upload.
- Downloaded artifact 15276404214 and verified its SHA-256 matches GitHub's digest. The 58-file generated dist had empty learning pools/lessons, no tested synthetic-fixture markers, and no B24 metadata identifiers.
- Cloudflare provider build 3063c4a6-409b-499c-9681-14d315ab9c63 / version f23715a9-af70-41eb-b29b-32d2403dcb47 succeeded. Direct live response identity remains NOT_VERIFIED.
- No application code, learner data, or restricted metadata changed. Readiness remains ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

## 2026-11-28 — earlier verification and privacy cleanup

- Rechecked public Web repository visibility, main/tree, open PRs, issue queue, and latest repository-wide Actions run.
- Merged PR #245: service-worker activation now deletes only stale app-prefixed caches; query-bearing published-data requests bypass runtime caching.
- Exact-head Verify #46167485559 passed the full CI job, including browser, accessibility, Lighthouse, artifact, and drift checks.
- Cloudflare reported a successful provider build for the PR head. Direct live response identity remains NOT_VERIFIED.
- Audited the current public tree and checked-in dist. Published learner and lesson arrays were empty and topic pages noindex, but some current files exposed unnecessary source metadata and language examples.
- The later cleanup removed those details from the current tree, preserved the empty state, used synthetic-only tests, and added publication-boundary regression guards. PR #251's post-merge verification is the current evidence recorded above.
- Historical Git and deployment evidence remains documented separately. No history rewrite or old-artifact purge was performed.

## Readiness

ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.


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

