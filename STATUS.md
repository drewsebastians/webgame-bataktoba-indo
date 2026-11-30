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
