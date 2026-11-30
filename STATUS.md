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
