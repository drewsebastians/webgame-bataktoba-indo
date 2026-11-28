# Batak Toba Play — Status

## Latest checkpoint — 2026-11-28

- Public repository main before this cleanup: 9948b2047980a7e6516739001efac101ecc9039c; tree f529d2ab8e17d5bba87382e3949f2dcca0b3ae4e.
- PR #245 merged at 9948b2047980a7e6516739001efac101ecc9039c. It scopes service-worker cache cleanup to this app's cache prefix and skips query-bearing published-data URLs.
- Exact-head Verify run #46167485559 passed. Its job included unit, build, smoke, browser, axe, Lighthouse, artifact upload, and dist-drift checks.
- Cloudflare reported a successful provider build for the PR head. That is provider build evidence; direct live response identity remains NOT_VERIFIED.
- Current change removes unnecessary source-specific metadata and examples from the public tree, keeps the public source registry empty, and adds publication-boundary regression tests. Exact-head CI is pending.

## Public content state

- Published word, phrase, sentence, learning-item, and lesson arrays: 0.
- Topic pools: 0; topic pages remain noindex.
- The public source registry is empty.
- No restricted source records or metadata are included in this checkpoint.

## Readiness

- ENGINEERING_READY: pending verification of the current cleanup change.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: deferred.

## Historical exposure

Earlier public-repository audits document content in historical Git objects and successful earlier deployments. This checkpoint does not rewrite history, delete refs, or claim old deployments and caches were purged. Direct live readback remains NOT_VERIFIED.

## Resume

1. Run the targeted publication-boundary tests, full unit suite, build, smoke, browser, accessibility, Lighthouse, and dist-drift checks.
2. Open a PR from the verified main SHA; merge only after exact-head CI passes.
3. Verify the post-main workflow and provider build. Attempt direct live response readback and record it separately.
4. Continue responsive browser UX, lesson/game flow, accessibility, privacy/security, performance, and PWA work independently of source readiness.
5. Keep source discovery and restricted metadata in the approved private workflow; transfer nothing without verified publication permission.
