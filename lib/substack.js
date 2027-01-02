import { savedPosts, series, seriesByTitle } from "@/data/home";
import { contact } from "@/data/profile";

// The newest posts on my blog, The Residual. Asked for on the server, at most once an hour.
// Everything is used as plain text, and a link counts only if it points at the blog itself.
const HOUR = 3600, NEW_FOR = 14 * 24 * HOUR * 1000, HOME = `${contact.blog}/`;

const names = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "\u2026", mdash: "\u2014", ndash: "\u2013", lsquo: "\u2018", rsquo: "\u2019", ldquo: "\u201c", rdquo: "\u201d" };
const char = (code) => { try { return String.fromCodePoint(code); } catch { return ""; } };
const decode = (s) => s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) => (hex ? char(parseInt(hex, 16)) : dec ? char(+dec) : names[name] ?? all));

/** What one tag of a feed item holds, as plain text */
function plain(item, tag) {
  const inside = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`).exec(item)?.[1] ?? "";
  const cdata = /^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/.exec(inside);
  return decode((cdata ? cdata[1] : decode(inside)).replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();
}

const slugOf = (url) => /\/p\/([\w-]+)/.exec(url)?.[1];
/** The label of a post: by its address, or else by how its title starts. Without one, its date is shown. */
const seriesOf = (slug, title) => series[slug] ?? seriesByTitle.find(([start]) => title.toLowerCase().startsWith(start.toLowerCase()))?.[1] ?? null;

export function readFeed(xml, now) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const title = plain(item, "title"), url = plain(item, "link"), when = Date.parse(plain(item, "pubDate"));
    return {
      title, url, about: plain(item, "description"),
      series: seriesOf(slugOf(url), title),
      day: Number.isNaN(when) ? null : new Date(when).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }),
      fresh: now - when >= 0 && now - when < NEW_FOR,
    };
  }).filter((p) => p.title && p.url.startsWith(HOME));
}

const saved = () => savedPosts.map(([title, slug]) => ({ title, url: `${HOME}p/${slug}`, about: "", series: seriesOf(slug, title), day: null, fresh: false }));

export async function latestPosts() {
  try {
    const r = await fetch(`${HOME}feed`, { next: { revalidate: HOUR }, signal: AbortSignal.timeout(6000) });
    if (!r.ok) throw new Error(`Substack answered ${r.status}`);
    const posts = readFeed(await r.text(), Date.now()).slice(0, 8);
    return posts.length ? posts : saved();
  } catch {
    return saved(); // Substack is down or busy: show the posts I know about
  }
}
