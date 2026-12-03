import fs from "node:fs";
import path from "node:path";

import { BLOG_FIGURES, type BlogFigureId } from "@/content/blog/figures";
import { formatArticleFootnote, type ArticleFootnote } from "@/content/blog/articleFootnote";
import {
  insertFigures,
  parseArticleMarkdown,
  readingMinutesFromText,
  readingText,
  type Block,
  type ParsedArticle,
  type SourceRow,
} from "@/content/blog/parseArticle";

export type BlogPostKind = "article" | "netz-updates";

export type BlogPost = ParsedArticle & {
  slug: string;
  kind: BlogPostKind;
  published: string;
  publishedLabel: string;
  readingMinutes: number;
  blocks: Block[];
  sources: SourceRow[];
  author?: string;
  ogImagePath?: string;
  calendarWeek?: number;
  footnote?: ArticleFootnote;
};

type PostFile = {
  slug: string;
  file: string;
  published: string;
  publishedLabel: string;
  hero: BlogFigureId;
  inserts: Parameters<typeof insertFigures>[1];
  kind?: BlogPostKind;
  author?: string;
  ogImagePath?: string;
  calendarWeek?: number;
  footnote?: ArticleFootnote;
  /** Entwurf: nicht in getBlogPosts(), nicht gerendert. */
  draft?: boolean;
};

/**
 * Further posts: add a markdown file in this folder and an entry here.
 * The markdown is the wording. Publication date and figures are the only extra fields.
 */
const POST_FILES: readonly PostFile[] = [
  {
    slug: "fnav-am-80-mw-umspannwerk",
    file: "fnav-am-80-mw-umspannwerk.md",
    published: "2026-12-03",
    publishedLabel: "03.12.2026",
    hero: "a2",
    inserts: [],
    author: "Phillipp Zarindast",
    footnote: {
      stand: "03.12.2026",
      citeHint: "Quellen in eckigen Klammern",
      scope: "Gemeint sind Batterie-Großspeicher",
    },
  },
  {
    slug: "netz-updates-kw-46",
    file: "netz-updates-kw-46.md",
    published: "2026-11-16",
    publishedLabel: "16.11.2026",
    hero: "kw46Deckblatt",
    inserts: [],
    kind: "netz-updates",
    author: "Phillipp Zarindast",
    calendarWeek: 46,
    ogImagePath: "/blog/netz-updates/kw-46/deckblatt.png",
    footnote: {
      stand: "16.11.2026",
      citeHint: "Quellen in eckigen Klammern",
      scope: "Gemeint sind Batterie-Großspeicher",
    },
  },
  {
    slug: "wann-der-speicher-laden-will",
    file: "wann-der-speicher-laden-will.md",
    published: "2026-11-04",
    publishedLabel: "04.11.2026",
    hero: "a2",
    inserts: [
      { kind: "after-paragraph", startsWith: "Dasselbe Preissignal kann also", figure: "a2zweiNetze" },
      { kind: "after-h2", heading: "Wo beide zusammenkommen", figure: "a3dreiBausteine" },
    ],
  },
  {
    slug: "warum-grossspeicher-das-netz-flexibler-machen",
    file: "warum-grossspeicher-das-netz-flexibler-machen.md",
    published: "2026-10-28",
    publishedLabel: "28.10.2026",
    hero: "a1",
    inserts: [
      { kind: "after-list-item", startsWith: "MW und MWh", figure: "b" },
      { kind: "after-paragraph", startsWith: "Zur Einordnung:", figure: "c" },
    ],
  },
  {
    slug: "november-resume-2026",
    file: "entwurf-november-resume-2026.md",
    published: "2026-12-05",
    publishedLabel: "05.12.2026 (geplant)",
    hero: "a1",
    inserts: [],
    draft: true,
  },
];

function loadPost(entry: PostFile): BlogPost {
  const filePath = path.join(process.cwd(), "content/blog", entry.file);
  const markdown = fs.readFileSync(filePath, "utf8");
  const parsed = parseArticleMarkdown(markdown);
  const blocks = insertFigures(parsed.blocks, entry.inserts);
  const article = { ...parsed, blocks };
  const sources = blocks.flatMap((block) => (block.type === "sources" ? block.rows : []));
  if (sources.length === 0) {
    throw new Error(`Beitrag ohne Quellen: ${entry.slug}`);
  }
  return {
    ...article,
    slug: entry.slug,
    kind: entry.kind ?? "article",
    published: entry.published,
    publishedLabel: entry.publishedLabel,
    author: entry.author,
    ogImagePath: entry.ogImagePath,
    calendarWeek: entry.calendarWeek,
    footnote: entry.footnote,
    readingMinutes: readingMinutesFromText(
      readingText({
        ...article,
        standLine: entry.footnote ? formatArticleFootnote(entry.footnote) : article.standLine,
        blocks: article.blocks.filter((block) => block.type !== "sources"),
      })
    ),
    sources,
  };
}

let cache: BlogPost[] | null = null;

export function getBlogPosts(): BlogPost[] {
  if (!cache) {
    cache = POST_FILES.filter((entry) => !entry.draft)
      .map(loadPost)
      .sort((a, b) => b.published.localeCompare(a.published));
  }
  return cache;
}

/** Entwürfe (draft: true) — nicht öffentlich gerendert. */
export function getBlogDrafts(): PostFile[] {
  return POST_FILES.filter((entry) => entry.draft);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}

export function heroFigure(post: BlogPost) {
  const entry = POST_FILES.find((item) => item.slug === post.slug);
  if (!entry) {
    throw new Error(`Beitrag ohne Titelbild: ${post.slug}`);
  }
  return BLOG_FIGURES[entry.hero];
}

export function readingLabel(minutes: number): string {
  return `${minutes} Min. Lesezeit`;
}
