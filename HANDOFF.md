# Batak Toba Play — Handoff

## Current checkpoint

Main is 330733209f615bb85c9212d6e6b2d09a1aab8569 (tree 9825ba6ada88e98573c5a478af2fef763bcf4804). PR #246 removed unnecessary source-specific metadata from the current public tree and merged from exact head f051c1046d34556c7558124b16424600e876ec37. Exact-head Verify #46170121251 and post-main Verify #46170589288 passed. The full CI workflow covered unit/browser/accessibility/Lighthouse checks, public artifact integrity, and committed-dist drift.

Cloudflare reported a successful provider build for PR head f051c104 (build a34db7f9-8954-4ef8-a4b0-3b51781b1a39). Direct live response identity remains NOT_VERIFIED: available readback tools could not provide page content. Treat the provider build and live response as separate evidence.

## Current public state

The published learning pools and lessons are empty, the source registry is empty, and zero-pool topic pages remain noindex. No source-specific metadata or learner records were moved into this public repository. Historical Git/deployment exposure remains documented; no history rewrite or purge is claimed.

Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

## Resume

1. Continue desktop/mobile browser UX and learning flow work independently of source readiness. Prioritize uncovered responsive, keyboard/touch, mistake-review, spaced-repetition, session, and offline paths from current main.
2. Run the current exact-head CI workflow for each change; keep browser fixtures synthetic and isolated from production data.
3. Continue source discovery and rights/provenance checks in the private Engine workflow. Do not copy restricted metadata or content here without verified publication permission.
4. Keep direct live response verification open until a supported method can confirm the deployed artifact.
