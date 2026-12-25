# My Music Radar

This repository contains the personal music archive, the canonical playlist rules, and the Daily5 website.

## Always read these first for music recommendations

- **Rules:** [Playlist Rules/PLAYLIST_RULES.md](Playlist%20Rules/PLAYLIST_RULES.md)
- **Personal archive:** [Personal Archive/playlist-archive.json](Personal%20Archive/playlist-archive.json)

AI tools and agents must follow the instructions in [AGENTS.md](AGENTS.md). The personal archive is the source of truth for historical selections; do not confuse it with the Daily5 site's own published playlist history.

## Repository layout

- `Personal Archive/` — original personal music archive; preserve it unchanged.
- `Playlist Rules/` — canonical curation and recommendation rules.
- `Daily5/` — static website and its separate published playlist history in `Daily5/data/playlists.json`.

For the website's Netlify configuration and publishing format, see [Daily5/README.md](Daily5/README.md).
