# Batak Toba Play — Handoff

## Current checkpoint

Public main is dbcda2426cb90b520d5c2f7f233e5075fe19076a (tree f59a5b7bb4dfbba6e10f0ac0bb2fd2d9224a8715). PR #248 added accessible game-setup group names and a 320 px browser regression; PR #249 recorded the checkpoint. Exact-head #46173685552 and current-main Verify #46174597161 passed. The current-main run passed all 100 Playwright browser tests, build/drift checks, accessibility checks, and 12 Lighthouse mobile/desktop profiles (performance 97–100; accessibility 100).

Cloudflare reported provider build success for PR #249 head bb10060d (build 1d0db140-91ee-4882-9539-d922cfd88ceb). This does not verify the live response identity; that remains NOT_VERIFIED.

## Current public state

The published learning pools and lessons are empty, the source registry is empty, and zero-pool topic pages remain noindex. No source-specific metadata or learner records were moved into this public repository. Historical Git/deployment exposure remains documented; no history rewrite or purge is claimed.

Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

## Resume

1. Maintain the completed A2/A3 browser acceptance with isolated synthetic fixtures. Add new engineering work when current-main evidence shows a gap.
2. Run the current exact-head CI workflow for each change; keep browser fixtures synthetic and isolated from production data.
3. Continue source discovery and rights/provenance checks in the private Engine workflow. Do not copy restricted metadata or content here without verified publication permission.
4. Keep direct live response verification open until a supported method can confirm the deployed artifact.
