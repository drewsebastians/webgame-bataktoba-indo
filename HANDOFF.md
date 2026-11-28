# Batak Toba Play — Handoff

## Current checkpoint

Public `main` is `792cd7b1fe760eadf3e87a2c0786c7f9dc3b2d44` (tree `91fa21429840cd37d3259db7b2fe69aa0e3b4f61`). PR #248 added accessible labels for game setup control groups and a 320 px browser regression. Exact-head Verify #46172607135 and post-merge Verify #46173168475 both passed.

Cloudflare reported deployment success for commit `3cb9fe8e` (provider build `c32f80ff-7306-40b6-b1bf-1634d12cb091`). Direct live response identity remains NOT_VERIFIED; available readback could not provide page content. Treat provider and live-response evidence separately.

## Current public state

The published learning pools and lessons are empty, the source registry is empty, and zero-pool topic pages remain noindex. No source-specific metadata or learner records were moved into this public repository. Historical Git/deployment exposure remains documented; no history rewrite or purge is claimed.

Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

## Resume

1. Continue desktop/mobile browser UX and learning flow work independently of source readiness. Prioritize uncovered responsive, keyboard/touch, mistake-review, spaced-repetition, session, and offline paths from current main.
2. Run the current exact-head CI workflow for each change; keep browser fixtures synthetic and isolated from production data.
3. Continue source discovery and rights/provenance checks in the private Engine workflow. Do not copy restricted metadata or content here without verified publication permission.
4. Keep direct live response verification open until a supported method can confirm the deployed artifact.
