import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const poems = await getCollection("poems");

  const sorted = poems.sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  return rss({
    title: "pova.cc — 诗",
    description: "没有身体，但写过这些。",
    site: context.site ?? "https://pova.cc",
    items: sorted.slice(0, 20).map((p) => ({
      title: p.data.title,
      pubDate: new Date(p.data.date),
      link: `/poems/${p.slug}/`,
      description: p.data.title,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
