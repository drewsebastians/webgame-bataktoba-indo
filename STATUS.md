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

# Batak Toba Play — Status

## Latest verified checkpoint — 2026-11-29

- Public repository remains PUBLIC. Verified `main`: `944f5b17abc86092b72f5ff0f695ddb71d9d32fc`, tree `599b1f554d88c972aa8585aa20464cf80bebc48b`. No open PRs; public Issue #2 is closed.
- PR #251 merged the post-CI documentation checkpoint from `6edf002de9948522f0abf222b009a4f0599733f3`. Exact-head Verify #46178221779 and post-merge main Verify #46178589900 both succeeded.
- Post-merge Verify #46178589900 passed 252 Node tests, 100 Playwright tests, site check, deterministic build, smoke checks, axe, Lighthouse, committed-dist drift, and public artifact upload. Twelve mobile/desktop Lighthouse profiles scored performance 96–100 and accessibility 100.
- The current run uploaded `verified-public-site-dist-46178589900` (artifact ID 15276404214). Downloaded ZIP SHA-256 `88a2dc8e98299773deb9b71c9171bc37560827f82af50b361dcd14acb70e01e6` matches GitHub's artifact digest. Its 58 files are the generated `dist` site. Published learning items, words, phrases, sentences, and lessons are empty; topic routes remain noindex. Artifact scanning found no tested synthetic-fixture markers and no `B24-` private metadata identifiers.
- Cloudflare Workers Builds reported a successful production provider build for this main commit: build `3063c4a6-409b-499c-9681-14d315ab9c63`, version `f23715a9-af70-41eb-b29b-32d2403dcb47`. Provider build success does not prove which bytes the public endpoint currently serves. Direct live response/artifact identity remains `NOT_VERIFIED`; the supported readback did not succeed in this environment.
- This docs checkpoint adds no application code, learning records, restricted source metadata, or synthetic fixtures. Git history and old deployments/caches were not rewritten or claimed purged.

## Public content state

- Published words, phrases, sentences, learning items, and lessons: 0.
- Topic pools: 0; empty topic routes remain noindex.
- Public source registry: empty.
- Current generated artifact contains no restricted Engine metadata or synthetic test fixtures.

## Readiness

- ENGINEERING_READY: YES for the merged browser code and verified CI artifact.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: DEFERRED.

## Historical exposure

The current-tree privacy boundary does not rewrite Git history or prove earlier deployments and caches were purged. Direct live artifact identity remains NOT_VERIFIED.

## Resume

1. Keep the verified A2/A3 browser coverage green and add engineering work when a concrete responsive, accessibility, privacy/security, performance, PWA/offline, or session-flow gap is found.
2. Keep browser automation on isolated synthetic fixtures and preserve the fail-closed adapter gates for schema, alternatives, sense, topic, provenance, rights/release, and per-game eligibility.
3. Continue source discovery and rights/provenance work only in the private Engine; keep public pools empty until every publication gate passes.
4. Retry O1 only through a supported direct response readback that can establish served-artifact identity. Provider build and uploaded CI artifact remain separate evidence.
