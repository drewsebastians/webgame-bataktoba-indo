# Public Repository Data Exposure Audit — 2026-11-28

## Scope

This read-only audit covered the public web repository at main commit 9948b2047980a7e6516739001efac101ecc9039c, tree f529d2ab8e17d5bba87382e3949f2dcca0b3ae4e, before the current cleanup. It inspected committed text files, public-data JSON, the source-information page, and the checked-in deployment tree. It did not retrieve external source content.

## Findings before this cleanup

- Published word, phrase, sentence, learning-item, and lesson arrays were empty. The topic registry contained six zero-pool topics, all marked noindex.
- The public source registry contained source-identifying records with version/fingerprint and acquisition details, rights/transfer state, derived-inventory notes, and private processing-pipeline identity/use-status fields.
- Empty published JSON and the built source-information page exposed source-specific repository and file references, internal-processing notes, and rights/derivation details.
- Public documentation contained unlicensed linguistic examples and source-specific processing details. No new records were added to published learner pools.
- The source registry was in the public Git tree but not in the checked-in dist tree. The source-information page and empty published JSON were in dist.

These artifacts were unnecessary for the public empty state and exceeded the minimum information needed to explain the publication gate.

## Historical Git and deployment exposure

Earlier public-repository audits document corpus-derived records in historical Git objects and successful deployments of earlier repository-root artifacts. They identify commit and workflow evidence without reproducing the linguistic records. This cleanup does not rewrite Git history, delete old refs, or claim that old deployments or cached artifacts have been purged. Those historical objects remain a separate owner decision.

The previous audits did not verify whether every legacy deployment artifact remains reachable today. Direct live-site readback was not completed as part of this repository-tree inspection; live artifact identity remains NOT_VERIFIED.

## Current-tree remediation in this change

- Empty the public source registry and remove source-specific identifiers, fingerprints, and derivation notes from empty published-data metadata.
- Remove linguistic examples and unnecessary source details from the public source page and current policy/engineering documents.
- Replace language examples in unit tests with explicit synthetic tokens; keep browser fixtures isolated from production data.
- Add a regression guard for empty publication pools, empty public source registry, and noindex topic state.
- Preserve the empty learner state and noindex behavior.

No private Engine records or metadata were imported into the public repository during this work.

## Readiness

- ENGINEERING_READY: pending exact-head CI and post-merge verification for this cleanup.
- DATA_READY: NO.
- PUBLICATION_READY: NO.
- LEARNING_READY: NO.
- MONETIZATION_READY: deferred.

A successful build or deployment proves engineering behavior only. It does not clear source rights, publication, learning, or monetization gates.
