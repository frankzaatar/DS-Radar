#!/usr/bin/env python3
"""Build a deterministic, model-neutral My Music Radar curator package."""
# Rebuild trigger: regenerate after package workflow concurrency fix.
# Keep generated curator exports synchronized with every source revision.
# Build runs against the latest main branch before exporting.
import csv, html, json, re, shutil, subprocess, unicodedata, zipfile
from pathlib import Path

ROOT = Path(".")
SRC = ROOT / "Personal Archive" / "Gemini Upload"
OUT = ROOT / "curator"
PARTS = [SRC / f"compact-archive-part-{i}-of-8.json" for i in range(1, 9)]
MANIFEST = SRC / "manifest.json"
ARCHIVE = ROOT / "Personal Archive" / "playlist-archive.json"
DAILY5 = ROOT / "Daily5" / "data" / "playlists.json"
RULES = ROOT / "Playlist Rules" / "PLAYLIST_RULES.md"
PROTOCOL = SRC / "CURATOR_ACCESS_PROTOCOL.md"
AGENTS = ROOT / "AGENTS.md"

def read_json(path):
    with path.open(encoding="utf-8") as f:
        return json.load(f)

def blob_sha(path):
    return subprocess.check_output(["git", "hash-object", str(path)], text=True).strip()

def split_track(value):
    value = html.unescape(str(value)).strip()
    return tuple(value.split(" - ", 1)) if " - " in value else ("", value)

def norm(value):
    value = unicodedata.normalize("NFKC", html.unescape(str(value))).casefold()
    value = "".join(c for c in unicodedata.normalize("NFKD", value) if not unicodedata.combining(c))
    return " ".join(re.sub(r"[^\w]+", " ", value, flags=re.UNICODE).split())

def main():
    required = [MANIFEST, ARCHIVE, DAILY5, RULES, PROTOCOL, AGENTS, *PARTS]
    for path in required:
        if not path.is_file():
            raise SystemExit(f"Required source file missing: {path}")

    manifest, archive, daily = read_json(MANIFEST), read_json(ARCHIVE), read_json(DAILY5)
    canonical_sha = blob_sha(ARCHIVE)
    if canonical_sha != manifest["canonical_archive"]["git_blob_sha1"]:
        raise SystemExit("Canonical archive Git blob SHA-1 does not match manifest")

    expected = {x["part"]: x for x in manifest["compact_archive"]["parts"]}
    playlist_total = track_total = 0
    for i, path in enumerate(PARTS, 1):
        meta = expected[i]
        if blob_sha(path) != meta["git_blob_sha1"]:
            raise SystemExit(f"Compact archive part {i} Git blob SHA-1 mismatch")
        data = read_json(path)
        playlists = data.get("playlists", [])
        tracks = sum(len(p.get("tracks", [])) for p in playlists)
        if len(playlists) != meta["playlist_count"] or tracks != meta["track_entry_count"]:
            raise SystemExit(f"Compact archive part {i} count mismatch")
        playlist_total += len(playlists)
        track_total += tracks

    canonical_playlists = archive.get("playlists", [])
    canonical_tracks = sum(len(p.get("tracks", [])) for p in canonical_playlists)
    if (len(canonical_playlists), canonical_tracks) != (
        manifest["canonical_archive"]["playlist_count"],
        manifest["canonical_archive"]["track_entry_count"],
    ):
        raise SystemExit("Canonical archive counts do not match manifest")
    if (playlist_total, track_total) != (
        manifest["compact_archive"]["total_playlist_count"],
        manifest["compact_archive"]["total_track_entry_count"],
    ):
        raise SystemExit("Compact archive totals do not match manifest")

    daily_playlists = daily.get("playlists", [])
    rows = []
    for playlist in canonical_playlists:
        for raw in playlist.get("tracks", []):
            artist, title = split_track(raw)
            rows.append(("personal_archive", artist, title))
    for playlist in daily_playlists:
        for track in playlist.get("tracks", []):
            rows.append(("daily5_history", str(track.get("artist", "")), str(track.get("title", ""))))

    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.iterdir():
        shutil.rmtree(old) if old.is_dir() else old.unlink()
    shutil.copy2(AGENTS, OUT / "AGENTS.md")
    shutil.copy2(RULES, OUT / "PLAYLIST_RULES.md")
    shutil.copy2(PROTOCOL, OUT / "CURATOR_ACCESS_PROTOCOL.md")
    shutil.copy2(MANIFEST, OUT / "source-manifest.json")
    shutil.copy2(DAILY5, OUT / "daily5-history.json")
    archive_out = OUT / "archive"
    archive_out.mkdir()
    for path in PARTS:
        shutil.copy2(path, archive_out / path.name)

    with (OUT / "dedupe-index.tsv").open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, delimiter="\t", lineterminator="\n")
        writer.writerow(["source", "artist", "title", "artist_normalized", "title_normalized", "match_key"])
        for source, artist, title in rows:
            an, tn = norm(artist), norm(title)
            writer.writerow([source, artist, title, an, tn, an + "||" + tn])

    package_manifest = {
        "package": "My Music Radar curator package",
        "schema_version": 1,
        "canonical_source": "GitHub repository frankzaatar/DS-Radar",
        "source_commit": subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip(),
        "canonical_archive": {"git_blob_sha1": canonical_sha, "playlist_count": len(canonical_playlists), "track_entry_count": canonical_tracks},
        "compact_archive": {
            "part_count": len(PARTS), "playlist_count": playlist_total, "track_entry_count": track_total,
            "parts": [{"file": "archive/" + p.name, "git_blob_sha1": blob_sha(p)} for p in PARTS],
        },
        "daily5_history": {
            "edition_count": len(daily_playlists),
            "track_entry_count": sum(len(p.get("tracks", [])) for p in daily_playlists),
            "git_blob_sha1": blob_sha(DAILY5),
        },
        "dedupe_index": {
            "file": "dedupe-index.tsv", "entries": len(rows),
            "normalization": "Unicode NFKC + casefold + diacritic removal + punctuation/whitespace normalization; version words retained",
            "note": "Convenience index only. Review candidate matches for recording identity; do not collapse remixes, covers, edits, demos, or live versions automatically.",
        },
    }
    (OUT / "manifest.json").write_text(json.dumps(package_manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = """# My Music Radar — Curator Package

Generated automatically from the canonical GitHub repository. GitHub remains the sole source of truth; do not edit these generated files.

## Required reading
1. AGENTS.md
2. PLAYLIST_RULES.md
3. CURATOR_ACCESS_PROTOCOL.md
4. manifest.json

## Archive
- archive/ contains eight compact JSON parts.
- daily5-history.json is the separate published Daily5 history.
- dedupe-index.tsv is a convenience index covering the personal archive and Daily5 history. It is not a substitute for checking track entries or reviewing version ambiguity.

## Verification
The package is rebuilt only after a GitHub Actions job validates the canonical archive, manifest, all eight part checksums, and playlist/track counts. See manifest.json for the verified snapshot and source commit.

AI curators must read all required rules and archive parts before taste analysis. Report access and duplicate-check limitations honestly. A proposal is not permission to publish.
"""
    (OUT / "README.md").write_text(readme, encoding="utf-8")
    with zipfile.ZipFile(ROOT / "my-music-radar-curator-package.zip", "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for path in sorted(OUT.rglob("*")):
            if path.is_file():
                z.write(path, path.relative_to(ROOT))
    print(f"Validated {playlist_total} playlists / {track_total} compact tracks; generated {len(rows)} dedupe entries across {len(daily_playlists)} Daily5 editions.")

if __name__ == "__main__":
    main()
