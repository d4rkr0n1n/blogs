import Link from "next/link";
import { ScrollToHash } from "@/components/posts-link";
import { SiteShell } from "@/components/site";
import { Button, Card, Label, Ph, Section, StatusDot, Terminal } from "@/components/ui";
import { formatDate, getPosts } from "@/lib/posts";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  const posts = getPosts();
  return (
    <SiteShell>
      <ScrollToHash />
      <main>
        <div className="grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Label>00 / field notes</Label>
            <h1 className="mt-5 text-[clamp(3.6rem,7vw,7rem)] leading-[.95] tracking-hero">
              Notes from <Ph>the terminal.</Ph>
            </h1>
            <p className="mt-8 max-w-[640px] text-base leading-8 text-ink">
              Infrastructure. Security. Delivery. Write-ups on the unglamorous engineering that
              keeps everything else from falling apart.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="#posts">
                Read the posts <span aria-hidden="true">↓</span>
              </Button>
              <Button variant="secondary" href={`${basePath}/design-system.html`}>
                Design system <span aria-hidden="true">↗</span>
              </Button>
            </div>
            <div className="mt-8">
              <StatusDot>
                {posts.length} {posts.length === 1 ? "entry" : "entries"} published
              </StatusDot>
            </div>
          </div>

          <Terminal>
            mridul@localhost:~ $ ./introduce.sh
            <br />
            Everything is fine. That&apos;s suspicious.
            <br />
            <span className="text-warn">Latest: {posts[0]?.title ?? "nothing yet"}</span>
            <br />
            <span className="text-phosphor">$</span> <span className="text-dim">enter command...</span>
          </Terminal>
        </div>

        <Section id="posts" label="01 / posts">
          <h2 className="mt-3.5 text-4xl tracking-display sm:text-6xl">
            Latest <Ph>entries.</Ph>
          </h2>
          {posts.length === 0 ? (
            <div className="mt-10 rounded-lg border border-line bg-band p-6 text-xs text-muted">
              <span className="text-phosphor">$</span> ls posts/
              <br />
              <span className="text-dim">0 entries. Nothing published yet.</span>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
              {posts.map((post, i) => (
                <Link key={post.slug} href={`/posts/${post.slug}`} className="block">
                  <Card
                    index={String(posts.length - i).padStart(2, "0")}
                    icon="◇"
                    label={`${post.label} · ${formatDate(post.date)}`}
                    title={post.title}
                    tags={post.tags}
                  >
                    {post.summary}
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </Section>
      </main>
    </SiteShell>
  );
}
