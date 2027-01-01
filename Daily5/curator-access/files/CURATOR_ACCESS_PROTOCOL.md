# Curator Access and Archive Verification Protocol

This protocol applies to every AI curator, agent, script, or person preparing a Daily5 proposal from My Music Radar materials.

## 1. Keep access, integrity, duplicate checking, and curation separate

Report these independently:

1. **Repository access** — which required files were retrieved in full, and whether access was read-only or included write capability.
2. **Archive integrity** — whether all compact personal-archive parts passed the manifest checks.
3. **Daily5 duplicate check** — whether the proposed tracks were compared against the complete Daily5 history.
4. **Curation quality** — musical judgment, discovery, sequencing, metadata accuracy, and listening-link quality.

A successful connection is not proof of a complete archive read. Archive integrity is not a duplicate check. None of these measures curation quality.

## 2. Required files

Before taste analysis or playlist creation:

- Retrieve \`AGENTS.md\` and read it in full.
- Retrieve \`Playlist Rules/PLAYLIST_RULES.md\` and read it in full.
- Retrieve this protocol and \`Personal Archive/Gemini Upload/manifest.json\`.
- Retrieve all eight compact archive JSON files listed in the manifest.
- Retrieve the complete \`Daily5/data/playlists.json\` separately for the Daily5 duplicate check.
- Do not treat a search excerpt, partial preview, filename listing, or successful repository connection as having read a file in full.
- State explicitly if any file is missing, truncated, inaccessible, or only partially parsed.

The canonical personal archive remains \`Personal Archive/playlist-archive.json\`. The compact parts are a portable verification/read package, not a replacement source of truth. The website history at \`Daily5/data/playlists.json\` is a separate dataset and must never be merged into the personal archive.

## 3. Personal archive integrity

Use the manifest as the expected inventory. For each of the eight compact parts:

1. Confirm the exact filename and part number.
2. Retrieve the complete file, not a snippet.
3. Verify its Git blob SHA-1 against \`git_blob_sha1\`. This is the Git object ID for the exact file contents, not a claim of a SHA-256 checksum.
4. Parse the entire file as JSON.
5. Confirm the part metadata and playlist/track counts match the manifest.
6. Confirm all eight parts are present exactly once and their totals match the manifest.

A pass requires all eight parts to pass. If the environment cannot compute or verify Git blob IDs, report that checksum verification was not performed; do not silently mark it passed. If any count differs, stop and report the discrepancy.

The personal archive is used to understand the user's taste and discover meaningful musical connections. **It is not a duplicate blacklist.** Do not compare candidate tracks against the personal archive, run an archive duplicate audit, or require a dedupe index. A track's presence in the personal archive is not a reason to exclude it.

## 4. Daily5 duplicate checking — the only duplicate ban

For every proposed Daily5 edition:

- Retrieve and parse the complete, current \`Daily5/data/playlists.json\`.
- Compare every proposed track against every track in that file, across all historical, scheduled, and published editions.
- Report the number of Daily5 editions and track entries actually loaded.
- Compare normalized artist/title pairs, not title alone. Normalization may standardize Unicode, case, whitespace, and punctuation, but must preserve meaningful version information.
- Treat live versions, remixes, edits, demos, remasters, covers, alternate recordings, and featured-artist credits carefully. Do not automatically collapse distinct recordings into one match. Surface uncertain or near matches for human review.
- Re-fetch the complete history immediately before finalizing or scheduling the five selections.
- If the history cannot be fetched or parsed completely, report **Daily5 duplicate check incomplete** and do not claim the proposal is repeat-free.

A manual skim, partial history read, title-only search, or unverified model assertion is not a complete Daily5 duplicate check. No personal-archive comparison is required or permitted as part of this check.

## 5. Required curator report

Include a short report with:

- Repository access: pass / partial / fail; files retrieved in full; read/write capability known or unknown.
- Rules: whether \`AGENTS.md\` and \`PLAYLIST_RULES.md\` were read in full.
- Personal archive integrity: parts passed out of 8; playlist and track totals; checksum status.
- Daily5 history: number of editions and track entries loaded.
- Daily5 duplicate check: complete / incomplete; method; exact matches and possible matches.
- Curation: assessed separately from access and verification.

Do not use a single overall "verified" or "complete" label to hide a failure in one of these dimensions.

## 6. Publishing boundary

Curators may prepare proposals and supporting evidence. Passing this protocol does not itself grant permission to publish, schedule, modify repository files, or change the personal archive. Scheduling or publishing requires the user's explicit authorization. Never modify the canonical personal archive unless the user explicitly requests an archive edit.
