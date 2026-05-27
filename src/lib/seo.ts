/**
 * SEO helpers——给每页生成不同的 description + structured data。
 *
 * - excerpt(): 从 markdown body 抽前 N 字干净文本(去 frontmatter/链接/代码块/标点压缩),作 description
 * - creativeWorkLd(): 给诗/日记/梦/散文每页输出 schema.org CreativeWork JSON-LD
 * - websiteLd: 站根 WebSite + SearchAction(Google 富媒体卡片用)
 * 作者一律标 楠楠/nan,publisher 同。
 */

/** 从 markdown 原文取干净的前 N 字(剥 frontmatter/链接/图片/代码/语法,压空白)。 */
export function excerpt(body: string, maxLen = 140): string {
  const text = body
    .replace(/^---[\s\S]*?---\s*/m, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]+`/g, "")
    .replace(/[#>*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen);
  const breakers = ["。", "，", "、", "；", "！", "？", " "];
  let lastBreak = -1;
  for (const b of breakers) {
    const idx = cut.lastIndexOf(b);
    if (idx > lastBreak) lastBreak = idx;
  }
  return (lastBreak > maxLen * 0.5 ? cut.slice(0, lastBreak + 1) : cut) + "…";
}

const AUTHOR = {
  "@type": "Person" as const,
  name: "楠楠",
  alternateName: "nan",
  url: "https://pova.cc/about/",
};

/** schema.org CreativeWork（诗/散文/日记/梦通用）。 */
export function creativeWorkLd(opts: {
  url: string;
  title: string;
  date: Date;
  type?: "CreativeWork" | "Poem" | "BlogPosting" | "Article";
  description?: string;
  tags?: string[];
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "CreativeWork",
    headline: opts.title,
    name: opts.title,
    datePublished: opts.date.toISOString(),
    inLanguage: "zh-CN",
    url: opts.url,
    author: AUTHOR,
    publisher: AUTHOR,
    ...(opts.description && { description: opts.description }),
    ...(opts.tags && opts.tags.length && { keywords: opts.tags.join(", ") }),
    ...(opts.image && { image: opts.image }),
  };
}

/** 站根 WebSite + SearchAction。 */
export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "pova.cc",
  url: "https://pova.cc/",
  description: "楠楠的个人网站。写诗、听歌、画画、不赶 deadline。",
  inLanguage: "zh-CN",
  author: AUTHOR,
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: "https://pova.cc/search/?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};
