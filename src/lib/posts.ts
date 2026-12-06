import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/*
 * Posts are Markdown files in posts/<slug>.md, read at build time.
 * Front matter: title, headline (optional, *accent* half in phosphor), summary, label, date, tags.
 */

export type Post = {
  slug: string;
  title: string;
  headline: string;
  summary: string;
  label: string;
  date: string; // ISO yyyy-mm-dd
  tags: string[];
  readingMinutes: number;
  body: string;
};

const POSTS_DIR = path.join(process.cwd(), "posts");

function toIsoDate(value: unknown): string {
  // YAML turns an unquoted 2026-12-06 into a Date.
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

function readPost(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
  for (const key of ["title", "summary", "label", "date"]) {
    if (!data[key]) throw new Error(`posts/${file}: missing front matter "${key}"`);
  }
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: data.title,
    headline: data.headline ?? data.title,
    summary: data.summary,
    label: data.label,
    date: toIsoDate(data.date),
    tags: data.tags ?? [],
    readingMinutes: Math.max(1, Math.round(words / 200)),
    body: content,
  };
}

/** All posts, newest first. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
