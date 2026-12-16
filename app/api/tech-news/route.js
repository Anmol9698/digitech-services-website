import { XMLParser } from "fast-xml-parser";

const feeds = [
  ["BBC News", "www.bbc.co.uk", "https://feeds.bbci.co.uk/news/technology/rss.xml"],
  ["Ars Technica", "arstechnica.com", "https://feeds.arstechnica.com/arstechnica/index"],
];

async function readFeed([source, host, url]) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(6000),
    headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(String(response.status));
  const parser = new XMLParser({ parseTagValue: false, htmlEntities: true });
  const items = parser.parse(await response.text()).rss.channel.item;
  return [items].flat().flatMap(item => {
    const published = Date.parse(item?.pubDate);
    if (!Number.isFinite(published) || typeof item.title !== "string" ||
        !item.title.trim() || !URL.canParse(item.link)) return [];
    const link = new URL(item.link);
    if (link.protocol !== "https:" || link.hostname !== host) return [];
    return [{ source, title: item.title.trim(), link: link.href, published }];
  });
}

export async function GET() {
  const results = await Promise.allSettled(feeds.map(readFeed));
  const stories = results.flatMap(result => result.status === "fulfilled" ? result.value : [])
    .sort((a, b) => b.published - a.published);
  if (!stories.length) {
    return Response.json({ stories: [] }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json({ stories: stories.slice(0, 6) }, {
    headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=300" },
  });
}
