# My Music Radar — Curator Package

Generated automatically from the canonical GitHub repository. GitHub remains the sole source of truth; do not edit these generated files.

## Required reading
1. AGENTS.md
2. PLAYLIST_RULES.md
3. CURATOR_ACCESS_PROTOCOL.md
4. manifest.json

## Archive
- archive/ contains eight compact JSON parts.
- daily5-history.json is the separate published Daily5 history.
- `dedupe-index.tsv` is a legacy convenience index, not a required selection tool. Do not use it to compare candidates against the personal archive. Daily5 repeats are checked only against `Daily5/data/playlists.json`.

## Verification
The package is rebuilt only after a GitHub Actions job validates the canonical archive, manifest, all eight part checksums, and playlist/track counts. See manifest.json for the verified snapshot and source commit.

AI curators must read the rules and archive parts for taste analysis. Check repeats only against the complete Daily5 history; do not audit personal-archive duplicates. Report access and Daily5-check limitations honestly. A proposal is not permission to publish.
