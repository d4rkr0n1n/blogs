# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A Next.js 16 site (App Router, TypeScript, Tailwind CSS v4 through `@tailwindcss/turbopack`, React 19) published to GitHub Pages as `d4rkr0n1n/blogs`. Source lives in `src/app/`, and anything in `public/` is copied unchanged into the build output.

## Commands

- `npm run dev`: dev server at http://localhost:3000 (no base path)
- `npm run build`: static export to `out/`
- `npm run lint`: ESLint (flat config, `eslint-config-next`)
- To preview the production build, serve `out/` under a `/blogs` path, because asset URLs are prefixed with `/blogs`.

There is no test suite.

## Static export constraints

`next.config.ts` sets `output: "export"` because GitHub Pages only serves static files. As a result:
- There is no server at runtime: no route handlers, server actions, middleware/proxy, ISR, `cookies()`/`headers()`, or `next/image` optimization (`images.unoptimized` is on). Dynamic routes need `generateStaticParams`.
- `cacheComponents` and `partialPrefetching` are left off on purpose. Next refuses to export when either is enabled.
- `basePath` is `/blogs` in production and empty in dev. Use `next/link` and `next/image` so URLs get the prefix. Hard-coded absolute paths like `/foo.svg` break in production.

## Posts

Posts are Markdown files in `posts/<slug>.md`. To publish a post, add a file; nothing else needs registering.
- Front matter: `title`, `summary`, `label`, `date` (`"yyyy-mm-dd"`) are required; `headline` and `tags` are optional. In `headline`, the `*accent*` half is rendered in phosphor. `src/lib/posts.ts` reads the files at build time, sorts them newest first and works out the reading time.
- `src/app/posts/[slug]/page.tsx` builds one static page per file (`generateStaticParams`, `dynamicParams = false`).
- `src/components/markdown.tsx` renders the body with `react-markdown` + `remark-gfm`, mapping each element to the components in `src/components/prose.tsx`. It adds a few conventions on top of standard Markdown:
  - `*emphasis*` inside a heading is the phosphor half of the heading.
  - A blockquote whose first line is `**bold**` becomes a callout, with that line as its title.
  - ` ```terminal title="…" shell="…" status="…" ` renders a `Terminal` window, with `>`/`$` prompts coloured.
  - The first paragraph is styled as the lead.
  - Other fenced code blocks show their language as a label.
- Raw HTML in Markdown is not rendered.

## Deploy

`.github/workflows/static.yml` runs on every push to `main` (or by manual dispatch). It runs `npm ci && npm run build` on Node 22 and uploads `out/` to Pages.

## Design system

**Read `DESIGN.md` before any UI work.** It lists the tokens, type scale, components and rules of the "Phosphor Terminal" system. The two points that most often catch people out:
- Tailwind's default palette is cleared in `src/app/globals.css` (`--color-*: initial`), so `bg-zinc-900` and similar classes do nothing. Use the tokens (`bg-void`, `text-cream`, `border-line`, `text-phosphor`, …).
- Build UI from the primitives in `src/components/ui.tsx`. Links to files in `public/` built with a plain `<a>` need `process.env.NEXT_PUBLIC_BASE_PATH`.
