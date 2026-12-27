const DATA_URL = "data/playlists.json";
const SPOTIFY_CLIENT_ID = "ddbbbc2a421e4b34b02e531baa925db1";
const SPOTIFY_SCOPES = ["playlist-read-private","playlist-read-collaborative","playlist-modify-public","playlist-modify-private"].join(" ");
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

function todayInJerusalem() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jerusalem",
    year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function sortedPlaylists(items) {
  const today = todayInJerusalem();
  return items
    .map((item, index) => ({ item, index }))
    .filter(entry => entry.item && entry.item.date && entry.item.date <= today)
    .sort((a, b) => b.item.date.localeCompare(a.item.date) || b.index - a.index)
    .map(entry => entry.item);
}

function imageFor(item) {
  return item.image && item.image.url ? item.image.url : FALLBACK_IMAGE;
}

function renderTrack(track, index) {
  const links = [];
  if (track.spotify_url || track.spotify_album_url) links.push(`<a class="listen-link" href="${escapeHTML(track.spotify_url || track.spotify_album_url)}" target="_blank" rel="noopener noreferrer" aria-label="Listen on Spotify">SP ↗</a>`);
  if (track.apple_music_url) links.push(`<a class="listen-link" href="${escapeHTML(track.apple_music_url)}" aria-label="Listen on Apple Music">APL ↗</a>`);
  if (track.youtube_url) links.push(`<a class="listen-link" href="${escapeHTML(track.youtube_url)}" target="_blank" rel="noopener noreferrer" aria-label="Listen on YouTube">YT ↗</a>`);
  if (track.bandcamp_url) links.push(`<a class="listen-link" href="${escapeHTML(track.bandcamp_url)}" target="_blank" rel="noopener noreferrer" aria-label="Listen on Bandcamp">BC ↗</a>`);
  if (track.amazon_music_url) links.push(`<a class="listen-link" href="${escapeHTML(track.amazon_music_url)}" target="_blank" rel="noopener noreferrer" aria-label="Listen on Amazon Music">AM ↗</a>`);
  const tags = [track.year, track.genre].filter(Boolean).map(tag => `<span class="track-tag">${escapeHTML(tag)}</span>`).join("");
  const bandcampPlayer = track.bandcamp_url
    ? `<div class="bandcamp-player" data-bandcamp-url="${escapeHTML(track.bandcamp_url)}"><button class="bandcamp-play" type="button">Play on Bandcamp</button></div>`
    : "";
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
      ${bandcampPlayer}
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
      ${item.image && item.image.source ? `<a class="hero-caption" href="${escapeHTML(item.image.source)}" target="_blank" rel="noopener noreferrer" aria-label="View image source: ${escapeHTML(credit)}">${escapeHTML(credit)}</a>` : `<span class="hero-caption">${escapeHTML(credit)}</span>`}
    </div>
    <div class="playlist-meta">
      <div><p class="playlist-date">${escapeHTML(prettyDate(item.date))}</p><p class="playlist-curator">Curated by ${escapeHTML(item.curator || "Dovi")}</p><h2 class="playlist-title">${escapeHTML(item.title || "The Daily5 selection")}</h2></div>
      <p class="playlist-note">${escapeHTML(item.note || "Five songs selected for a little daily discovery.")}</p>
    </div>
    <ol class="track-list">${tracks.map(renderTrack).join("")}</ol>
    <section class="playlist-export" aria-label="Create or update a Spotify playlist">
      <div class="playlist-export-copy">
        <p class="eyebrow">Take the music with you</p>
        <h3>Today's five, on Spotify.</h3>
        <p id="spotify-status" class="spotify-status">Connect your Spotify account to create a playlist or add these songs to one you already have.</p>
      </div>
      <div class="playlist-export-actions">
        <button class="spotify-button" id="spotify-create" type="button">Create new playlist</button>
        <button class="spotify-button spotify-button-secondary" id="spotify-add" type="button">Add to existing playlist</button>
      </div>
      <div id="spotify-existing" class="spotify-existing" hidden>
        <label for="spotify-playlist-select">Choose a playlist</label>
        <select id="spotify-playlist-select"><option value="">Loading your playlists…</option></select>
        <button class="spotify-button" id="spotify-add-confirm" type="button">Add today's five songs</button>
      </div>
    </section>
  </article>`;
}

async function setupBandcampPlayers(root) {
  const players = [...root.querySelectorAll(".bandcamp-player[data-bandcamp-url]")];
  for (const container of players) {
    const button = container.querySelector("button");
    button.addEventListener("click", async () => {
      if (container.querySelector("iframe")) return;
      button.disabled = true;
      button.textContent = "Loading player…";
      try {
        const response = await fetch("/.netlify/functions/bandcamp-embed?url=" + encodeURIComponent(container.dataset.bandcampUrl));
        const data = await response.json();
        if (!response.ok || !data.embedUrl) throw new Error(data.error || "Player unavailable");
        const frame = document.createElement("iframe");
        frame.src = data.embedUrl;
        frame.title = "Bandcamp player";
        frame.loading = "lazy";
        frame.allow = "autoplay";
        frame.setAttribute("seamless", "");
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        container.replaceChildren(frame);
      } catch (error) {
        button.disabled = false;
        button.textContent = "Bandcamp player unavailable";
        button.title = error.message;
      }
    }, { once: true });
  }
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


function spotifyRedirectUri() { return window.location.origin + window.location.pathname; }
function spotifyConfigured() { return SPOTIFY_CLIENT_ID && SPOTIFY_CLIENT_ID !== "PASTE_SPOTIFY_CLIENT_ID_HERE"; }
function base64Url(bytes) { return btoa(String.fromCharCode(...new Uint8Array(bytes))).split("+").join("-").split("/").join("_").replace(/=+$/g,""); }
function randomVerifier(length=64) {
  const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
  const bytes=crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes,b=>chars[b%chars.length]).join("");
}
async function spotifyLogin() {
  if(!spotifyConfigured()) throw new Error("Spotify setup isn't finished yet. Add your Spotify Client ID in app.js first.");
  const verifier=randomVerifier();
  const challenge=base64Url(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  const state=randomVerifier(32);
  sessionStorage.setItem("daily5_spotify_verifier",verifier);
  sessionStorage.setItem("daily5_spotify_state",state);
  const params=new URLSearchParams({client_id:SPOTIFY_CLIENT_ID,response_type:"code",redirect_uri:spotifyRedirectUri(),code_challenge_method:"S256",code_challenge:challenge,state,scope:SPOTIFY_SCOPES});
  window.location.href="https://accounts.spotify.com/authorize?"+params.toString();
}
async function spotifyTokenRequest(params) {
  const response=await fetch("https://accounts.spotify.com/api/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(params)});
  const data=await response.json();
  if(!response.ok) throw new Error(data.error_description||data.error||"Spotify sign-in failed.");
  return data;
}
async function handleSpotifyCallback() {
  const query=new URLSearchParams(window.location.search), code=query.get("code"), error=query.get("error");
  if(!code&&!error) return;
  const savedState=sessionStorage.getItem("daily5_spotify_state"), state=query.get("state"), verifier=sessionStorage.getItem("daily5_spotify_verifier");
  const post=query.get("post"), date=query.get("date");
  const permalink = post ? "?post="+encodeURIComponent(post) : date ? "?date="+encodeURIComponent(date) : "";
  history.replaceState({},document.title,window.location.pathname+permalink);
  sessionStorage.removeItem("daily5_spotify_state"); sessionStorage.removeItem("daily5_spotify_verifier");
  if(error) throw new Error("Spotify authorization was cancelled.");
  if(!savedState||state!==savedState||!verifier) throw new Error("Spotify sign-in could not be verified. Please try again.");
  const token=await spotifyTokenRequest({grant_type:"authorization_code",code,redirect_uri:spotifyRedirectUri(),client_id:SPOTIFY_CLIENT_ID,code_verifier:verifier});
  localStorage.setItem("daily5_spotify_refresh_token",token.refresh_token||"");
  localStorage.setItem("daily5_spotify_refresh_expiry",String(Date.now()+token.expires_in*1000));
  window.daily5SpotifyAccessToken=token.access_token;
}
async function spotifyAccessToken() {
  const expiry=Number(localStorage.getItem("daily5_spotify_refresh_expiry")||0);
  if(window.daily5SpotifyAccessToken&&expiry>Date.now()+60000) return window.daily5SpotifyAccessToken;
  const refreshToken=localStorage.getItem("daily5_spotify_refresh_token");
  if(!refreshToken) { await spotifyLogin(); return null; }
  const token=await spotifyTokenRequest({grant_type:"refresh_token",refresh_token:refreshToken,client_id:SPOTIFY_CLIENT_ID});
  if(token.refresh_token) localStorage.setItem("daily5_spotify_refresh_token",token.refresh_token);
  localStorage.setItem("daily5_spotify_refresh_expiry",String(Date.now()+token.expires_in*1000));
  window.daily5SpotifyAccessToken=token.access_token;
  return token.access_token;
}
async function spotifyApi(path,options={}) {
  const token=await spotifyAccessToken(); if(!token) return null;
  const response=await fetch("https://api.spotify.com/v1"+path,{...options,headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",...(options.headers||{})}});
  const data=response.status===204?{}:await response.json().catch(()=>({}));
  if(response.status===401) { window.daily5SpotifyAccessToken=null; localStorage.removeItem("daily5_spotify_refresh_token"); throw new Error("Spotify connection expired. Please connect again."); }
  if(!response.ok) throw new Error(data.error?.message||"Spotify request failed ("+response.status+").");
  return data;
}
function spotifyTrackUris(playlist) {
  return (playlist.tracks||[]).map(track=>{ try { const url=new URL(track.spotify_url); const parts=url.pathname.split("/"); return url.hostname==="open.spotify.com" && parts[1]==="track" && parts[2] ? "spotify:track:"+parts[2] : null; } catch { return null; } }).filter(Boolean);
}
function setSpotifyStatus(message,isError=false) {
  const status=document.getElementById("spotify-status");
  if(status){status.textContent=message;status.classList.toggle("is-error",isError);}
}
async function getSpotifyPlaylists() {
  const profile=await spotifyApi("/me"); if(!profile) return [];
  let url="/me/playlists?limit=50"; const playlists=[];
  while(url) {
    const page=await spotifyApi(url.replace("https://api.spotify.com/v1",""));
    if(!page) break;
    playlists.push(...(page.items||[]).filter(item=>item.owner?.id===profile.id||item.collaborative));
    url=page.next||"";
  }
  return playlists;
}
async function addTracksToSpotifyPlaylist(id,uris) {
  if(!uris.length) throw new Error("No Spotify track links were found in today's playlist.");
  await spotifyApi("/playlists/"+encodeURIComponent(id)+"/items",{method:"POST",body:JSON.stringify({uris})});
}
function setupSpotifyPlaylistActions(playlist) {
  const create=document.getElementById("spotify-create"), add=document.getElementById("spotify-add"), panel=document.getElementById("spotify-existing"), select=document.getElementById("spotify-playlist-select"), confirm=document.getElementById("spotify-add-confirm");
  if(!create||!add||!panel||!select||!confirm) return;
  if(!spotifyConfigured()) setSpotifyStatus("One-time setup needed: add your Spotify Client ID to app.js, then connect your account.");
  else if(localStorage.getItem("daily5_spotify_refresh_token")) setSpotifyStatus("Spotify is connected in this browser. Choose either action below.");
  create.addEventListener("click",async()=>{
    sessionStorage.setItem("daily5_spotify_pending_action","create");
    create.disabled=true;
    try {
      setSpotifyStatus("Creating your new Spotify playlist…");
      const made=await spotifyApi("/me/playlists",{method:"POST",body:JSON.stringify({name:"Daily5 — "+prettyDate(playlist.date),description:"Five songs selected for you by Daily5.",public:true})});
      if(!made) return;
      await addTracksToSpotifyPlaylist(made.id,spotifyTrackUris(playlist));
      setSpotifyStatus("Done — today's five songs are in your new public playlist.");
      if(made.external_urls?.spotify){const link=document.createElement("a");link.href=made.external_urls.spotify;link.target="_blank";link.rel="noopener noreferrer";link.className="spotify-result-link";link.textContent="Open playlist in Spotify ↗";document.getElementById("spotify-status").append(" ",link);}
    } catch(error) { setSpotifyStatus(error.message,true); }
    finally { create.disabled=false; if (!sessionStorage.getItem("daily5_spotify_state")) sessionStorage.removeItem("daily5_spotify_pending_action"); }
  });
  add.addEventListener("click",async()=>{
    sessionStorage.setItem("daily5_spotify_pending_action","add");
    add.disabled=true; panel.hidden=false; select.innerHTML="<option value=''>Loading your playlists…</option>";
    try {
      const playlists=await getSpotifyPlaylists();
      select.innerHTML=playlists.length?"<option value=''>Select a playlist…</option>"+playlists.map(p=>'<option value="'+escapeHTML(p.id)+'">'+escapeHTML(p.name)+'</option>').join(""):"<option value=''>No editable playlists found</option>";
      setSpotifyStatus("Choose one of your playlists below. Its visibility setting will remain unchanged.");
    } catch(error) { select.innerHTML="<option value=''>Could not load playlists</option>"; setSpotifyStatus(error.message,true); }
    finally { add.disabled=false; if (!sessionStorage.getItem("daily5_spotify_state")) sessionStorage.removeItem("daily5_spotify_pending_action"); }
  });
  confirm.addEventListener("click",async()=>{
    if(!select.value){setSpotifyStatus("Please choose a playlist first.",true);return;}
    confirm.disabled=true;
    try { await addTracksToSpotifyPlaylist(select.value,spotifyTrackUris(playlist)); setSpotifyStatus("Done — today's five songs have been added to your selected playlist."); panel.hidden=true; }
    catch(error){setSpotifyStatus(error.message,true);}
    finally{confirm.disabled=false;}
  });
}

function renderPostNavigation(items, index) {
  const newer = index > 0 ? items[index - 1] : null;
  const older = index >= 0 && index < items.length - 1 ? items[index + 1] : null;
  const link = (item, direction, label) => item
    ? `<a class="post-nav-link post-nav-${direction}" href="./?post=${encodeURIComponent(item.id)}" aria-label="${label}: ${escapeHTML(item.title || "Daily5 selection")}">
        <span class="post-nav-direction">${label}</span>
        <span class="post-nav-title">${escapeHTML(item.title || "The Daily5 selection")}</span>
        <span class="post-nav-date">${escapeHTML(prettyDate(item.date))}</span>
      </a>`
    : `<span class="post-nav-link post-nav-disabled post-nav-${direction}" aria-disabled="true"><span class="post-nav-direction">${label}</span><span class="post-nav-title">No more posts</span></span>`;
  return `<nav class="post-navigation" aria-label="Archive post navigation">
    ${link(older, "previous", "← Previous")}
    ${link(newer, "next", "Next →")}
  </nav>`;
}

async function initHome() {
  const root = document.getElementById("latest-playlist");
  try {
    const items = await loadData();
    const params = new URLSearchParams(window.location.search);
    const requestedPost = params.get("post");
    const requestedDate = params.get("date");
    const selected = requestedPost
      ? items.find(item => item.id === requestedPost)
      : requestedDate ? items.find(item => item.date === requestedDate) : items[0];
    const isArchivePost = Boolean(requestedPost || requestedDate);
    if (selected) {
      const selectedIndex = items.indexOf(selected);
      root.innerHTML = (isArchivePost ? '<p class="archive-back"><a href="archive.html">← Back to archive</a></p>' : "") +
        renderPlaylist(selected) +
        (isArchivePost ? renderPostNavigation(items, selectedIndex) : "");
    } else {
      root.innerHTML = renderEmpty();
    }
    if (selected) {
      setupBandcampPlayers(root);
      let callbackError = "";
      try { await handleSpotifyCallback(); } catch (error) { callbackError = error.message; }
      setupSpotifyPlaylistActions(selected);
      if (callbackError) { setSpotifyStatus(callbackError, true); sessionStorage.removeItem("daily5_spotify_pending_action"); }
      const pendingAction = sessionStorage.getItem("daily5_spotify_pending_action");
      if (pendingAction === "create") document.getElementById("spotify-create")?.click();
      if (pendingAction === "add") document.getElementById("spotify-add")?.click();
    }
  } catch (error) {
    root.innerHTML = renderEmpty();
  }
}

function archiveCard(item) {
  const tracks = Array.isArray(item.tracks) ? item.tracks : [];
  const summary = tracks.slice(0, 3).map(track => track.title).filter(Boolean).join(" · ");
  return `<article class="archive-card">
    <a href="./?post=${encodeURIComponent(item.id || item.date)}" aria-label="Open ${escapeHTML(item.title || "Daily5 playlist")}">
      <img src="${escapeHTML(imageFor(item))}" alt="" loading="lazy">
      <div class="archive-card-body">
        <p class="archive-card-date">${escapeHTML(prettyDate(item.date))}</p>
        <p class="archive-card-curator">Curated by ${escapeHTML(item.curator || "Dovi")}</p>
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
