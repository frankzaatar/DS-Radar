const DATA_URL = "data/playlists.json";
const FALLBACK_IMAGE = "https://commons.wikimedia.org/wiki/Special:FilePath/Vincent_van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg";

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));

function prettyDate(date) {
  const parsed = new Date(date + "T12:00:00");
  return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat("en", {
    day: "numeric", month: "long", year: "numeric"
  }).format(parsed);
}

function sortedPlaylists(items) {
  return [...items].filter(item => item && item.date).sort((a, b) => b.date.localeCompare(a.date));
}

function imageFor(item) {
  return item.image && item.image.url ? item.image.url : FALLBACK_IMAGE;
}

function renderTrack(track, index) {
  const links = [];
  if (track.spotify_url) links.push(`<a class="listen-link" href="${escapeHTML(track.spotify_url)}" target="_blank" rel="noopener noreferrer" aria-label="Listen on Spotify">SPOTIFY ↗</a>`);
  if (track.youtube_url) links.push(`<a class="listen-link" href="${escapeHTML(track.youtube_url)}" target="_blank" rel="noopener noreferrer" aria-label="Listen on YouTube">YOUTUBE ↗</a>`);
  if (track.apple_music_url) links.push(`<a class="listen-link" href="${escapeHTML(track.apple_music_url)}" target="_blank" rel="noopener noreferrer" aria-label="Listen on Apple Music">APPLE MUSIC ↗</a>`);
  const tags = [track.year, track.genre].filter(Boolean).map(tag => `<span class="track-tag">${escapeHTML(tag)}</span>`).join("");
  const artwork = track.artwork_url
    ? `<img class="track-artwork" src="${escapeHTML(track.artwork_url)}" alt="${escapeHTML(track.artwork_alt || (track.album ? track.album + " album cover" : "Album artwork"))}" loading="lazy" onerror="this.style.visibility='hidden'">`
    : `<span class="track-artwork track-artwork-placeholder" aria-hidden="true">♪</span>`;
  return `<li class="track">
    <span class="track-number">${String(index + 1).padStart(2, "0")}</span>
    ${artwork}
    <div class="track-info">
      <p class="track-title">${escapeHTML(track.title || "Untitled")}</p>
      <p class="track-artist">${escapeHTML(track.artist || "Unknown artist")}${track.album ? " · " + escapeHTML(track.album) : ""}</p>
      ${track.why ? `<p class="track-why">${escapeHTML(track.why)}</p>` : ""}
      ${tags ? `<div class="track-tags">${tags}</div>` : ""}
    </div>
    <div class="track-links">${links.join("")}</div>
  </li>`;
}

function renderPlaylist(item) {
  const image = imageFor(item);
  const credit = item.image && item.image.credit ? item.image.credit : "Public-domain artwork";
  const tracks = Array.isArray(item.tracks) ? item.tracks : [];
  return `<article class="playlist">
    <div class="playlist-hero">
      <img src="${escapeHTML(image)}" alt="${escapeHTML(item.image && item.image.alt ? item.image.alt : "Artwork for this Daily5 playlist")}" onerror="this.src='${FALLBACK_IMAGE}'">
      <span class="hero-caption">${escapeHTML(credit)}</span>
    </div>
    <div class="playlist-meta">
      <div><p class="playlist-date">${escapeHTML(prettyDate(item.date))}</p><h2 class="playlist-title">${escapeHTML(item.title || "The Daily5 selection")}</h2></div>
      <p class="playlist-note">${escapeHTML(item.note || "Five songs selected for a little daily discovery.")}</p>
    </div>
    <ol class="track-list">${tracks.map(renderTrack).join("")}</ol>
  </article>`;
}

function renderEmpty() {
  return `<div class="empty-state">
    <div class="empty-symbol">♪</div>
    <h2>The first five are on their way.</h2>
    <p>This is where the latest Daily5 selection will appear. Once the first playlist is added, it will stay here while older days collect in the archive.</p>
  </div>`;
}

async function loadData() {
  const response = await fetch(DATA_URL, { cache: "no-store" });
  if (!response.ok) throw new Error("Could not load playlist data");
  const data = await response.json();
  return sortedPlaylists(Array.isArray(data.playlists) ? data.playlists : []);
}

async function initHome() {
  const root = document.getElementById("latest-playlist");
  try {
    const items = await loadData();
    const requestedDate = new URLSearchParams(window.location.search).get("date");
    const selected = requestedDate ? items.find(item => item.date === requestedDate) : items[0];
    root.innerHTML = selected
      ? (requestedDate ? '<p class="archive-back"><a href="archive.html">← Back to archive</a></p>' : "") + renderPlaylist(selected)
      : renderEmpty();
  } catch {
    root.innerHTML = renderEmpty();
  }
}

function archiveCard(item) {
  const tracks = Array.isArray(item.tracks) ? item.tracks : [];
  const summary = tracks.slice(0, 3).map(track => track.title).filter(Boolean).join(" · ");
  return `<article class="archive-card">
    <a href="./?date=${encodeURIComponent(item.date)}" aria-label="Open playlist for ${escapeHTML(prettyDate(item.date))}">
      <img src="${escapeHTML(imageFor(item))}" alt="" loading="lazy">
      <div class="archive-card-body">
        <p class="archive-card-date">${escapeHTML(prettyDate(item.date))}</p>
        <h2>${escapeHTML(item.title || "The Daily5 selection")}</h2>
        <p>${escapeHTML(item.note || summary)}</p>
        <span class="archive-card-count">${tracks.length} SONGS &nbsp; ↗</span>
      </div>
    </a>
  </article>`;
}

async function initArchive() {
  const root = document.getElementById("archive-list");
  const search = document.getElementById("archive-search");
  const count = document.getElementById("archive-count");
  let items = [];
  try {
    items = await loadData();
  } catch {
    root.innerHTML = renderEmpty();
    count.textContent = "Archive unavailable";
    return;
  }
  function draw() {
    const term = search.value.trim().toLocaleLowerCase();
    const filtered = items.filter(item => {
      const haystack = [item.date, item.title, item.note, ...(item.tracks || []).flatMap(t => [t.title, t.artist, t.genre])].join(" ").toLocaleLowerCase();
      return haystack.includes(term);
    });
    count.textContent = `${filtered.length} ${filtered.length === 1 ? "playlist" : "playlists"}`;
    root.innerHTML = filtered.length ? filtered.map(archiveCard).join("") : `<div class="empty-state"><h2>No matches found.</h2><p>Try another artist, song or date.</p></div>`;
  }
  search.addEventListener("input", draw);
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page === "archive") initArchive();
  else initHome();
});
