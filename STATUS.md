# Batak Toba Play — Status

## Latest verified checkpoint — 2026-11-28

- Validated web code checkpoint: main `1680127fa587613eb2c294c00d5803df87078b27`, tree `080571d5bf7ebad858ca613cceb9007ac2951581`. PR #250 (documentation checkpoint) merged from `0d2ec69c2b910e00b23fcf3fc1221c337b74e590`.
- Exact-head Verify #46176815635 and post-merge main Verify #46177371510 both succeeded. The post-merge run completed check, unit, build, smoke, browser, axe, Lighthouse, committed-dist drift, and public-artifact upload steps.
- Browser evidence: 100 Playwright tests passed. Lighthouse covered 12 mobile/desktop profiles; performance was 97–100 and accessibility was 100.
- Tested scope includes responsive 320/640 px layouts, keyboard/touch navigation, five-minute lesson → quiz → mistake review → spaced repetition → dictionary, flashcards, alternatives and sense context, offline fallback, security headers, and isolated synthetic fixtures. The public data adapter still fails closed on schema, provenance, rights/release gates, and per-game eligibility.
- Cloudflare's PR #250 comment reports a successful provider production build for commit `0d2ec69c` (build `492ee2ca-3c20-4263-aab0-e2ee96658227`). This is provider-build evidence; direct live response/artifact identity remains `NOT_VERIFIED`.
- Public issue #2 is closed. No content-bearing change or restricted source metadata was added by this checkpoint.

## Public content state

- Published words, phrases, sentences, learning items, and lessons: 0.
- Topic pools: 0; empty topic routes remain noindex.
- Public source registry: empty.
- No restricted source records or metadata are included in the current public tree.

## Readiness

- ENGINEERING_READY: YES for the merged browser code and verified CI artifact.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: DEFERRED.

## Historical exposure

The current-tree privacy boundary does not rewrite Git history, remove old refs, or prove earlier deployments and caches were purged. Direct live artifact identity remains NOT_VERIFIED.

## Resume

1. Keep A2 responsive-session and A3 accessibility/security/performance/PWA checks green; add synthetic regressions when a new gap is identified.
2. Continue private source discovery independently. Transfer no restricted data or metadata without verified publication permission.
3. Keep empty public pools and noindex routes until quality, provenance, rights, and learning gates pass.
4. Resume direct live response verification only through a supported readback method.
