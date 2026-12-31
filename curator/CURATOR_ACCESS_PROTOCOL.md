# Curator Access and Archive Verification Protocol

This protocol applies to every AI curator, agent, script, or person preparing a Daily5 proposal from My Music Radar materials.

## 1. Separate the three jobs

Report these as independent results:

1. **Repository access** — which required files were actually retrieved, in full, and whether access was read-only or included write capability.
2. **Archive verification** — whether every compact archive part passed the manifest checks, and whether the separate Daily5 history was checked for repeats. No personal-archive duplicate check is required.
3. **Curation quality** — the musical judgment, discovery, sequencing, metadata accuracy, and listening-link quality of the proposed edition.

A successful connection is not proof of a complete archive read. A complete archive read is not a duplicate check and must not be used as one. Neither is a measure of curation quality.

## 2. Required first step: repository and rules access

Before taste analysis or playlist creation:

- Retrieve `AGENTS.md` and read it in full.
- Retrieve `Playlist Rules/PLAYLIST_RULES.md` and read it in full.
- Retrieve this protocol and `Personal Archive/Gemini Upload/manifest.json`.
- Retrieve all eight compact archive JSON files listed in the manifest.
- Retrieve `Daily5/data/playlists.json` separately when checking Daily5 publication history.
- Do not treat a search excerpt, partial preview, filename listing, or a successful repository connection as having read a file in full.
- State explicitly if any file is missing, truncated, inaccessible, or only partially parsed.

The canonical source archive remains `Personal Archive/playlist-archive.json`. The compact parts are a portable verification/read package, not a replacement source of truth. The website history at `Daily5/data/playlists.json` is a separate dataset and must never be merged into the personal archive.

## 3. Mandatory archive integrity checks

Use the manifest as the expected inventory. For each part:

1. Confirm the exact filename and part number.
2. Retrieve the complete file, not a snippet.
3. Verify its Git blob SHA-1 against `git_blob_sha1`. This is the Git object ID for the exact file contents, not a claim of a SHA-256 checksum.
4. Parse the entire file as JSON.
5. Confirm `source_sha`, `total_playlists`, `part`, and `playlist_count` match the manifest.
6. Count the playlist objects and the track entries in their `tracks` arrays; compare both counts with the manifest.
7. Confirm all eight parts are present exactly once, their playlist counts sum to 386, and their track-entry counts sum to 9,679.

A pass requires all eight parts to pass. If the environment cannot compute or verify Git blob IDs, report that checksum verification was not performed; do not silently mark it passed. If any count differs, stop and report the discrepancy.

The manifest is tied to the canonical archive's Git blob SHA. If the canonical archive changes, the compact package and manifest must be regenerated and revalidated before they are used as a complete snapshot.

## 4. Daily5-history repeat checking

For every proposed Daily5 track, check against:

- every track in the existing `Daily5/data/playlists.json` publication history.

The comparison must cover the complete `Daily5/data/playlists.json` history and report the number of Daily5 entries and track entries actually loaded. Compare normalized artist/title pairs, not title alone. Normalization may standardize Unicode, case, whitespace, and punctuation, but must not erase meaningful version information. Do not compare against the personal archive.

Treat live versions, remixes, edits, demos, remasters, covers, alternate recordings, and featured-artist credits carefully. Do not automatically collapse distinct recordings into one match. Surface uncertain or near matches for human review.

A manual skim, partial Daily5-history read, title-only search, or unverified model assertion is not a complete repeat check. If a deterministic comparison cannot be run, report **Daily5 repeat check incomplete** and list the limitation. Never claim that a proposal is clear of Daily5 repeats unless the complete history was loaded and compared.

## 5. Required curator report

Include a short verification report with:

- Repository access: pass / partial / fail; files retrieved in full; read/write capability known or unknown.
- Rules: whether `AGENTS.md` and `PLAYLIST_RULES.md` were read in full.
- Archive integrity: parts passed out of 8; playlists and track entries counted; checksum status.
- Daily5 history: number of editions and track entries loaded.
- Daily5-history repeat check: complete / incomplete; method; exact matches and possible matches. No personal-archive duplicate audit is performed or required.
- Curation: assessed separately from access and verification.

Do not use a single overall "verified" or "complete" label to hide a failure in one of these dimensions.

## 6. Publishing boundary

Curators may prepare proposals and supporting evidence. Passing this protocol does not itself grant permission to publish, modify repository files, or change the personal archive. Publishing must remain an explicit, separately authorized action by the user or designated publisher. Never modify the canonical personal archive unless the user explicitly requests an archive edit.
