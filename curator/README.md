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
- The personal archive is a taste-analysis resource, not a duplicate blacklist.
- Check candidate repeats only against the complete `daily5-history.json` file. No archive-wide dedupe index is generated or required.

## Verification
The package is rebuilt only after a GitHub Actions job validates the canonical archive, manifest, all eight part checksums, and playlist/track counts. See manifest.json for the verified snapshot and source commit.

AI curators must read all required rules and archive parts before taste analysis. Verify archive integrity separately from checking candidate repeats against Daily5 history. A proposal is not permission to publish or schedule.
