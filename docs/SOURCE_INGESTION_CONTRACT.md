# Source Ingestion Contract — Batak Toba Play

This document defines a future consumer-side schema boundary. It is not a source record, rights grant, or permission to transfer data.

## Candidate shape

A candidate item may include:

- Stable item ID and item type.
- Batak Toba content, Indonesian alignment, and explicit alternatives.
- Sense and dialect context, topic mapping, and per-game eligibility.
- Source provenance, source-family lineage, evidence and conflict state.
- Source-specific processing, retention, publication, attribution, and commercial-use permissions.

Schema validation must reject missing or contradictory required fields. Unknown rights, provenance, evidence, sense, or eligibility fail closed. No private or restricted source metadata is copied into this repository unless publication of that metadata is verified separately.

Synthetic browser and adapter fixtures use clearly marked synthetic tokens and are isolated from production pools.

## Invariant gates

1. Verify source-specific authority for the intended processing and storage before source-content access.
2. Verify publication authority for both a learner item and its associated metadata before public transfer.
3. Preserve source-family independence, provenance, alternatives, conflicts, topic mapping, and game-specific eligibility.
4. HUMAN_REVIEWED requires documented human inspection; automated evidence checks do not set that state.
5. Keep published pools empty and topic pages noindex while any required gate is unresolved.
6. Passing schema, CI, build, or deployment checks is ENGINEERING_READY evidence only.

The current public data workflow is disabled. Source discovery can proceed separately in an approved restricted location while website engineering continues in parallel.
