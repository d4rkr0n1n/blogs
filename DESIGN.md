# DESIGN.md

The Phosphor Terminal design system, as used in this repo. The visual reference is `public/design-system.html` (live at `/blogs/design-system.html`). This file covers how that system maps onto the code.

**Where things live**

| What | File |
| --- | --- |
| Tokens (Tailwind v4 `@theme`) and base styles | `src/app/globals.css` |
| Font loading (`next/font/google`) | `src/app/layout.tsx` |
| Components | `src/components/ui.tsx` |
| Visual reference page | `public/design-system.html` |

## Principles

1. **One accent.** Phosphor green is the only hue. No second accent, no light mode, no pill buttons.
2. **Contrast floor.** Readable text is at least 4.5:1 on `void`, `band` and `card`. `dim` is the dimmest colour allowed for readable text.
3. **10px minimum.** No text below 10px. Small labels make up for their size with wide tracking.
4. **No raw hex.** Classes use tokens. A new shade means a new token in `globals.css`.
5. **Hide decoration.** Glyphs such as `</>`, `●`, `↗` and oversized index numbers get `aria-hidden="true"`.
6. **16px inputs on phones.** Use `text-base sm:text-xs` so iOS doesn't zoom in on focus.

## Colour

Tailwind's default palette is cleared (`--color-*: initial`), so only the tokens below exist. Each one is available with every colour prefix: `bg-*`, `text-*`, `border-*`, `outline-*` and so on. Opacity modifiers also work, e.g. `border-phosphor/55`.

### Surfaces (darkest → lightest)

| Token | Hex | Use |
| --- | --- | --- |
| `void` | `#080b0b` | Page background; text on phosphor buttons |
| `band` | `#0b100d` | Alternate section bands, terminal status bar |
| `band-alt` | `#0f1612` | Stats strip |
| `surface` | `#0e1312` | Terminal body, mobile menu |
| `card` | `#101712` | Cards, panels, modal rows |
| `chrome` | `#151b18` | Terminal and modal title bars, tags |
| `tile` | `#18241a` | Icon tiles |

### Lines

| Token | Hex | Use |
| --- | --- | --- |
| `line` | `#23302b` | Default borders and dividers |
| `line-strong` | `#35453a` | Secondary buttons, tags, timeline rail |
| `line-accent` | `#3b5240` | Icon tile borders |

### Text (contrast ratio against `void`)

| Token | Hex | Ratio | Use |
| --- | --- | --- | --- |
| `cream` | `#eaf0e7` | 17.0:1 | Headlines, primary text |
| `ink` | `#b5c1b8` | 10.6:1 | Lead paragraphs, emphasis in body text |
| `body` | `#a0afa3` | 8.6:1 | Body copy |
| `muted` | `#8fa393` | 7.4:1 | Card copy, secondary paragraphs |
| `faded` | `#89998e` | 6.6:1 | Nav links, captions |
| `dim` | `#728576` | 5.0:1 | Meta, micro labels, placeholders (the floor) |
| `ghost` | `#28362b` | 1.6:1 | Decoration only, always `aria-hidden` |

### Accent and status

| Token | Hex | Use |
| --- | --- | --- |
| `phosphor` | `#b5f66a` | The one accent: labels, highlights, primary buttons, focus rings |
| `phosphor-hi` | `#d1ff9e` | Hover state on phosphor fills |
| `warn` | `#d3af73` | Terminal warnings only |
| `dot-red` / `dot-amber` / `dot-green` | `#e67d70` / `#dfba65` / `#85c47a` | Terminal window lights only |

## Typography

There are two typefaces. `font-display` is **Space Grotesk** (500–700), used for headings. `font-mono` is **DM Mono** (300–500), used for everything else and set as the body default.

Base styles make `h1`–`h4` Space Grotesk, bold and uppercase. Add `normal-case` for sentence-case card titles.

| Role | Classes |
| --- | --- |
| Hero H1 | `text-[clamp(3.6rem,7vw,7rem)] leading-[.95] tracking-hero` |
| Section H2 | `text-4xl sm:text-6xl tracking-display` |
| Card H3 | `text-[22px] normal-case leading-[1.15] tracking-card` |
| Lead | `text-base leading-8 text-ink` |
| Body | `text-sm leading-[1.7] text-body` (the body default) |
| Micro label | `text-micro uppercase tracking-label text-phosphor` (use `<Label>`) |

| Tracking token | Value |
| --- | --- |
| `tracking-hero` | `-0.085em` |
| `tracking-display` | `-0.07em` |
| `tracking-card` | `-0.05em` |
| `tracking-label` | `0.24em` |

Headlines usually split into a cream half and a phosphor half: `Latest <Ph>entries.</Ph>`.

## Surface treatment

- **Background grid:** the body draws a 52px grid of `phosphor` lines at 3.5% opacity. Don't add other background patterns.
- **Radii:** `rounded-md` (6px) for buttons and tiles, `rounded-lg` (8px) for cards, `rounded-xl` (12px) for terminal windows. Never `rounded-full` on buttons. Round shapes are only for dots and lights.
- **Glow:** `shadow-glow` (`0 0 44px` phosphor at 12%) goes on terminals and on hovered cards only.
- **Motion:** hover lifts elements by 3px (`hover:-translate-y-[3px]`) over 150–200ms. Primary buttons and cards lift; nothing else moves.
- **Selection and focus:** selected text is phosphor on void. `:focus-visible` shows a 2px phosphor outline with a 2px offset.

## Components

All components are in `src/components/ui.tsx`. Use them rather than restyling elements by hand.

| Component | Purpose | Notes |
| --- | --- | --- |
| `Label` | Micro label, such as `01 / posts` | Takes any `div` props |
| `Ph` | Phosphor accent span | For the highlighted half of a headline |
| `Button` | Link styled as a button | `variant`: `primary` (phosphor fill, lifts on hover), `secondary` (strong outline, turns phosphor on hover), `outline` (small phosphor outline that fills on hover). Text is uppercase. |
| `Tag` | Technology or topic tag | Chrome fill, `line-strong` border, uppercase micro text |
| `StatusDot` | Phosphor dot plus a status line | The dot is `aria-hidden` |
| `Card` | Content card | Props: `index` (rendered in ghost and hidden), `icon`, `label`, `title`, `tags`, `children` |
| `Terminal` | Window with lights, title bar and status bar | Props: `title`, `shell`, `status`, `children`. Use `text-warn` for warnings and `text-phosphor` for prompts. |
| `Section` | Top-bordered page section with a label | Props: `id`, `label`, `className` |

### Example

```tsx
import { Button, Card, Ph, Section } from "@/components/ui";

<Section id="work" label="02 / selected systems">
  <h2 className="mt-3.5 text-4xl tracking-display sm:text-6xl">
    Tools <Ph>of the trade.</Ph>
  </h2>
  <Card index="01" icon="◇" label="secure delivery" title="Pipelines that don't betray you." tags={["Jenkins", "Vault"]}>
    CI/CD workflows, automated quality checks, and secrets management.
  </Card>
  <Button href="#contact">Let&apos;s talk <span aria-hidden="true">→</span></Button>
</Section>
```

## Layout

- Page container: `mx-auto max-w-[1180px] px-[max(5vw,16px)]`.
- Sections: `border-t border-line py-14`, starting with a `Label` numbered `NN / name`.
- Card grids: `grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4`.

## Adding a token

1. Add it to the `@theme` block in `src/app/globals.css`, e.g. `--color-name: #hex;`.
2. If it's a text colour, check its contrast against `void`, `band` and `card` (at least 4.5:1), unless it's decorative only.
3. Add it to this file and to `public/design-system.html`.
