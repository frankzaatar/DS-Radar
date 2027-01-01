# Instructions for AI tools and agents

Before doing any music taste analysis, music recommendations, or playlist creation in this repository:

1. Read \`Playlist Rules/PLAYLIST_RULES.md\` in full.
2. Read \`Personal Archive/playlist-archive.json\` as the user's personal historical music archive.
3. Treat those two files as the canonical source of truth. Do not rely on remembered chat context when the files are available.
4. Do not confuse the personal archive with \`Daily5/data/playlists.json\`, which is the website's published and scheduled Daily5 history.
5. Never modify the personal archive unless the user explicitly asks for an archive edit.
6. Follow the rules file's exclusions, equal playlist weighting, taste interpretation, recent-release requirement, verification standards, and publishing boundaries.
7. If either canonical file is unavailable or unreadable, say so; do not guess or silently proceed as though it was read.

The Daily5 website is in \`Daily5/\`. Its Netlify publish root is that folder; files outside it are not part of the public website.

## External curator access and archive verification

Before any external or independent curator performs taste analysis or proposes a Daily5 edition, require the \`Personal Archive/Gemini Upload/CURATOR_ACCESS_PROTOCOL.md\` workflow.

- The curator must read \`Personal Archive/Gemini Upload/manifest.json\` first, then retrieve and validate all eight compact archive parts against it.
- The compact parts are a portable read package; the canonical source remains \`Personal Archive/playlist-archive.json\`.
- Report repository access and archive integrity honestly, separately from curation quality.
- The personal archive is a taste-analysis and musical-connection resource only. Do not compare proposed tracks against it, run an archive duplicate audit, or require an archive-wide dedupe index.
- Check proposed tracks for repeats only against the complete \`Daily5/data/playlists.json\` history, including all scheduled and published editions.
- Passing the access protocol does not authorize publishing or repository edits. Publishing requires separate explicit authorization. Never edit the personal archive without the user's explicit request.
