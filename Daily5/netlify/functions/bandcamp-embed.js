// Resolve a public Bandcamp track/album URL to its official embedded player.
exports.handler = async (event) => {
  const raw = event.queryStringParameters?.url || "";
  let page;
  try { page = new URL(raw); } catch {
    return { statusCode: 400, headers: { "content-type": "application/json" }, body: JSON.stringify({ error: "Invalid Bandcamp URL." }) };
  }
  if (!/^https?:$/.test(page.protocol) || !/(^|\.)bandcamp\.com$/i.test(page.hostname) || !/^\/(track|album)\//.test(page.pathname)) {
    return { statusCode: 400, headers: { "content-type": "application/json" }, body: JSON.stringify({ error: "Only public Bandcamp track and album pages are supported." }) };
  }
  try {
    const response = await fetch(page.href, { headers: { "user-agent": "Mozilla/5.0 (compatible; Daily5/1.0; +https://dsdaily5.netlify.app)" } });
    if (!response.ok) throw new Error("Bandcamp returned HTTP " + response.status);
    const html = await response.text();
    const meta = html.match(/<meta[^>]+(?:property|name)=["']og:video(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i)
      || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']og:video(?::secure_url)?["']/i);
    let embedUrl = meta ? meta[1].replace(/&amp;/g, "&") : "";
    if (!embedUrl) {
      const props = html.match(/<meta[^>]+name=["']bc-page-properties["'][^>]+content=["']([^"']+)["']/i);
      if (props) {
        const decoded = props[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&");
        const type = decoded.match(/"item_type"\s*:\s*"([at])"/)?.[1];
        const id = decoded.match(/"item_id"\s*:\s*(\d+)/)?.[1];
        if (type && id) embedUrl = "https://bandcamp.com/EmbeddedPlayer/" + (type === "a" ? "album" : "track") + "=" + id + "/size=large/bgcol=ffffff/linkcol=bd593d/tracklist=false/transparent=true/";
      }
    }
    const parsed = embedUrl ? new URL(embedUrl) : null;
    if (!parsed || parsed.hostname !== "bandcamp.com" || !parsed.pathname.startsWith("/EmbeddedPlayer/")) throw new Error("Bandcamp did not expose an embeddable player for this page.");
    return { statusCode: 200, headers: { "content-type": "application/json", "cache-control": "public, max-age=86400" }, body: JSON.stringify({ embedUrl: parsed.href }) };
  } catch (error) {
    return { statusCode: 502, headers: { "content-type": "application/json" }, body: JSON.stringify({ error: error.message || "Could not resolve Bandcamp player." }) };
  }
};
