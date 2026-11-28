# Master Execution Plan — Batak Toba Play

## Guardrails

- Product target remains a desktop and mobile browser website, not a native app.
- Website engineering and private source discovery proceed in parallel.
- Keep published pools empty and topic routes noindex until quality, provenance, and rights gates pass.
- Keep restricted source data and metadata in the approved private location.
- Do not fabricate translations, claim HUMAN_REVIEWED without human inspection, or claim rights clearance without evidence.
- Report ENGINEERING_READY, DATA_READY, PUBLICATION_READY, LEARNING_READY, and MONETIZATION_READY separately.

## Latest verified checkpoint — 2026-11-28

- Validated code checkpoint: main `1680127fa587613eb2c294c00d5803df87078b27`, tree `080571d5bf7ebad858ca613cceb9007ac2951581`; PR #250 captured the docs checkpoint from head `0d2ec69c2b910e00b23fcf3fc1221c337b74e590`.
- Exact-head Verify #46176815635 and post-merge Verify #46177371510 succeeded. The full workflow completed check, unit, build, smoke, browser, axe, Lighthouse, dist-drift, and public-artifact upload.
- 100 Playwright browser tests passed. The synthetic acceptance covered 320/640 px, session/quiz/review/dictionary, flashcards, keyboard/touch, sense alternatives, security headers, offline fallback, and fixture isolation. Twelve Lighthouse profiles measured performance 97–100 and accessibility 100.
- Cloudflare reported a successful provider production build for PR #250 head `0d2ec69c`, build `492ee2ca-3c20-4263-aab0-e2ee96658227`. Direct live response/artifact identity remains NOT_VERIFIED.
- A2 responsive/session and A3 accessibility/privacy/security/performance/PWA acceptance are done for the tested scope. O1 direct-live verification remains blocked. The public issue #2 is closed.

## P0 — Public privacy boundary

Keep source registry, published items, and lesson pools empty; keep zero-pool topic pages noindex. Do not rewrite Git history or claim old deployments/caches were purged. Transfer no private data or metadata.

## P0 — Browser engineering

Maintain the completed synthetic browser flows and fail-closed upstream adapter checks for schema, alternatives, sense disambiguation, topic mapping, provenance, rights/release gates, and eligibility per game. Add tests only for concrete gaps; isolate all fixtures from production.

## P1 — Private data work

Continue non-Bible Batak Toba discovery for numbers, greetings, and family in the private workflow. Track source identity, rights, processing authority, provenance, source-family independence, conflicts, topic coverage, and per-game eligibility. Do not transfer metadata/content without verified publication permission.

## Deployment verification

Provider build success and direct live response are separate evidence. O1 remains blocked until a supported readback proves the served artifact identity.

## Readiness

- ENGINEERING_READY: YES for current code and verified CI artifact.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: DEFERRED.

A successful build or provider deployment does not establish data, publication, learning, or monetization readiness.
