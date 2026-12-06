import Link from "next/link";
import { PostsLink } from "@/components/posts-link";
import { Label } from "@/components/ui";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1180px] flex-1 px-[max(5vw,16px)]">
      <header className="flex items-center justify-between py-8">
        <Link href="/">
          <Label>mridul.roy / blogs</Label>
        </Link>
        <nav className="flex gap-6 text-micro uppercase tracking-[.15em] text-faded">
          <PostsLink className="hover:text-phosphor">Posts</PostsLink>
          <a className="hover:text-phosphor" href={`${basePath}/design-system.html`}>
            Design system
          </a>
        </nav>
      </header>
      {children}
      <footer className="flex justify-between border-t border-line py-8 text-micro uppercase tracking-[.15em] text-dim">
        <span>© {new Date().getFullYear()} Mridul Roy</span>
        <span>
          <span aria-hidden="true" className="text-phosphor">
            ●{" "}
          </span>
          static export
        </span>
      </footer>
    </div>
  );
}
