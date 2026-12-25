# Instructions for AI tools and agents

Before doing any music taste analysis, music recommendations, or playlist creation in this repository:

1. Read `Playlist Rules/PLAYLIST_RULES.md` in full.
2. Read `Personal Archive/playlist-archive.json` as the user's personal historical music archive.
3. Treat those two files as the canonical source of truth. Do not rely on remembered chat context when the files are available.
4. Do not confuse the personal archive with `Daily5/data/playlists.json`, which is only the website's published Daily5 history.
5. Never modify the personal archive unless the user explicitly asks for an archive edit.
6. Follow the rules file's exclusions, series weights, taste interpretation, recent-release requirement, verification standards, and publishing boundaries.
7. If either canonical file is unavailable or unreadable, say so; do not guess or silently proceed as though it was read.

The Daily5 website is in `Daily5/`. Its Netlify publish root is that folder; files outside it are not part of the public website.
