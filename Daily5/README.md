# Daily5

A small, static personal music-discovery site. No framework, build step, database, or API key is required.

## Netlify setup

This site lives inside the `Daily5` folder of the `frankzaatar/DS-Radar` repository.

When importing the repository into Netlify, use:

- **Base directory:** `Daily5`
- **Build command:** leave blank
- **Publish directory:** `.`

The included `netlify.toml` also sets the publish directory to the current folder. After the first deploy, Netlify will rebuild the site whenever files in the connected branch change.

## Adding a playlist

Update `data/playlists.json`. Add the newest playlist to the `playlists` array. The homepage automatically displays the most recent date; the archive automatically lists all playlists newest first.

Example:

```json
{
  "date": "2026-12-25",
  "title": "A little elsewhere",
  "note": "Five songs that take a few different roads.",
  "image": {
    "url": "https://example.org/public-domain-image.jpg",
    "alt": "Description of the artwork",
    "credit": "Artist / collection",
    "license": "Public domain",
    "source": "https://example.org/source-page"
  },
  "tracks": [
    {
      "title": "Song title",
      "artist": "Artist name",
      "year": "1974",
      "genre": "Soul",
      "why": "A short, specific note about why this one belongs.",
      "spotify_url": "https://open.spotify.com/track/...",
      "youtube_url": "https://www.youtube.com/watch?v=..."
    }
  ]
}
```

Each playlist should contain five tracks. Use real listening URLs where verified; leave a link field out if no reliable link is available. Artwork should be public domain or otherwise clearly licensed for reuse, and its source and license should be recorded.

## Files

- `index.html` — latest playlist
- `archive.html` — searchable playlist archive
- `data/playlists.json` — all playlist data
- `styles.css` / `app.js` — presentation and rendering
