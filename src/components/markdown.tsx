import type { Element, ElementContent } from "hast";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { A, C, H2, H3, OL, P, Pre, Strong, UL } from "@/components/prose";
import { Terminal } from "@/components/ui";

/*
 * Renders a post's Markdown with the Phosphor Terminal article components.
 * Conventions on top of standard Markdown (GFM):
 *   ## Plain *accent*       *emphasis* inside a heading is the phosphor half
 *   > **Title**             a blockquote that opens with a bold line is a callout
 *   > Body…
 *   ```terminal title="~/x" shell="zsh" status="…"   renders a Terminal window
 *   The first paragraph is the lead.
 */

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textOf).join("");
  return "";
}

function parseMeta(meta: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of (meta ?? "").matchAll(/(\w+)=(?:"([^"]*)"|(\S+))/g)) out[m[1]] = m[2] ?? m[3];
  return out;
}

function TerminalBlock({ code, meta }: { code: string; meta: Record<string, string> }) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div className="my-6">
      <Terminal title={meta.title} shell={meta.shell} status={meta.status}>
        {lines.map((line, i) => {
          const prompt = line.match(/^([>$]) /);
          return (
            <span key={i}>
              {i > 0 && <br />}
              {prompt ? (
                <>
                  <span className="text-phosphor">{prompt[1]}</span> {line.slice(2)}
                </>
              ) : (
                line
              )}
            </span>
          );
        })}
      </Terminal>
    </div>
  );
}

const components: Components = {
  h2: ({ children }) => <H2>{children}</H2>,
  h3: ({ children }) => <H3>{children}</H3>,
  p: ({ children }) => <P>{children}</P>,
  strong: ({ children }) => <Strong>{children}</Strong>,
  a: ({ href, children }) => <A href={href}>{children}</A>,
  ul: ({ children }) => <UL>{children}</UL>,
  ol: ({ children }) => <OL>{children}</OL>,
  code: ({ children }) => <C>{children}</C>, // inline only; blocks are handled by `pre`
  pre: ({ node }) => {
    const code = node?.children.find((c): c is Element => c.type === "element" && c.tagName === "code");
    if (!code) return null;
    const classes = (code.properties.className as string[] | undefined) ?? [];
    const lang = classes.find((c) => c.startsWith("language-"))?.slice("language-".length);
    const text = code.children.map(textOf).join("");
    const meta = (code.data as { meta?: string } | undefined)?.meta;
    if (lang === "terminal") return <TerminalBlock code={text} meta={parseMeta(meta)} />;
    return <Pre lang={lang}>{text}</Pre>;
  },
  blockquote: ({ children }) => (
    <aside className="my-8 rounded-lg border border-line-accent bg-tile/40 p-5 [&>p]:my-0 [&>p]:text-[14px] [&>p]:leading-7 [&>p:first-child>strong:first-child]:mb-2 [&>p:first-child>strong:first-child]:block [&>p:first-child>strong:first-child]:text-micro [&>p:first-child>strong:first-child]:font-normal [&>p:first-child>strong:first-child]:uppercase [&>p:first-child>strong:first-child]:tracking-label [&>p:first-child>strong:first-child]:text-phosphor">
      {children}
    </aside>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-line">
      <table className="w-full border-collapse text-left text-[13px] leading-6 [&_tbody_tr]:border-t [&_tbody_tr]:border-line [&_tbody_tr]:align-top">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-chrome text-micro uppercase tracking-[.15em] text-faded">{children}</thead>
  ),
  tbody: ({ children }) => <tbody className="bg-card text-body">{children}</tbody>,
  th: ({ children }) => <th className="px-4 py-3 font-medium">{children}</th>,
  td: ({ children }) => <td className="px-4 py-3 [&_em]:text-dim">{children}</td>,
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className="[&>p:first-child]:my-6 [&>p:first-child]:text-base [&>p:first-child]:leading-8 [&>p:first-child]:text-ink sm:[&>p:first-child]:text-lg sm:[&>p:first-child]:leading-9">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** Inline headline: text with *accent* runs rendered in phosphor. */
export function Headline({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
      <span key={i} className="text-phosphor">
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}
