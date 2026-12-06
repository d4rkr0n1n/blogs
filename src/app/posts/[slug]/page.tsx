import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Headline, Markdown } from "@/components/markdown";
import { PostsLink } from "@/components/posts-link";
import { SiteShell } from "@/components/site";
import { Label, Tag } from "@/components/ui";
import { formatDate, getPost, getPosts } from "@/lib/posts";

// Static export: one page per posts/*.md, nothing else.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: `${post.title} · Mridul Roy`, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <SiteShell>
      <main>
        <article className="mx-auto max-w-180 pt-12 pb-24">
          <PostsLink className="text-micro uppercase tracking-[.15em] text-faded hover:text-phosphor">
            <span aria-hidden="true">← </span>All posts
          </PostsLink>

          <header className="mt-10 border-b border-line pb-10">
            <Label>{post.label}</Label>
            <h1 className="mt-5 text-[clamp(2.4rem,6vw,4.25rem)] leading-[.95] tracking-display">
              <Headline text={post.headline} />
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-micro uppercase tracking-[.15em] text-dim">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingMinutes} min read</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {post.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </header>

          <Markdown>{post.body}</Markdown>
        </article>
      </main>
    </SiteShell>
  );
}
