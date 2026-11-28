# Restricted Data to Public Website — Interface Boundary

This document describes a future interface between restricted source research and the public browser game. It contains no source records, source-specific metadata, or language examples. It is not authorization to transfer data.

## Required learner-item fields

A candidate item must have a stable item ID, item type, Batak Toba content, Indonesian alignment, recorded alternatives where supported, sense/disambiguation context, topic mapping, source provenance, source-family lineage, rights/permission state, quality/conflict state, and per-game eligibility.

Each field must be validated against a versioned schema. Unknown or missing rights, provenance, dialect scope, evidence, or eligibility fail closed. Alternatives and competing senses must remain explicit; do not silently select one translation.

## Transfer gates

Before any data or metadata reaches the public repository or site:

1. Verify source-specific authority for processing, retention, derivative use, publication, attribution, and commercial use as applicable.
2. Verify that publication of the item and its associated metadata is authorized.
3. Preserve independent evidence, source-family lineage, conflicts, topic mapping, and game-specific eligibility.
4. Record human inspection before assigning HUMAN_REVIEWED.
5. Run schema, rights, quality, deduplication, build-isolation, and browser checks.
6. Verify the exact public artifact and report live response separately from provider build status.

A successful source validation, CI run, or deployment is not a rights grant and does not establish linguistic correctness or HUMAN_REVIEWED status.

## Current state

The public source registry and learner pools are empty. The upstream adapter remains fail-closed and synthetic browser fixtures are isolated from production. Website engineering continues while data discovery proceeds separately.
