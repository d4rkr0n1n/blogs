import type { ComponentProps, ReactNode } from "react";

/* Article typography for blog posts, built on Phosphor Terminal tokens. */

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-16 mb-5 text-3xl tracking-display sm:text-4xl [&_em]:text-phosphor [&_em]:not-italic">{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-10 mb-3 font-mono text-[13px] font-medium tracking-[.15em] text-faded">
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="my-5 text-[15px] leading-8 text-body">{children}</p>;
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-medium text-cream">{children}</strong>;
}

export function C({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm border border-line bg-chrome px-1.5 py-0.5 text-[0.85em] text-phosphor">
      {children}
    </code>
  );
}

export function Pre({ children, lang }: { children: string; lang?: string }) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-line bg-band">
      {lang && (
        <div className="border-b border-line bg-chrome px-4 py-2 text-micro uppercase tracking-[.15em] text-dim">
          {lang}
        </div>
      )}
      <pre className="overflow-x-auto px-5 py-4 text-[13px] leading-7 text-ink">
        <code>{children.trim()}</code>
      </pre>
    </div>
  );
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul className="my-5 space-y-2.5 text-[15px] leading-8 text-body [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-phosphor [&>li]:before:content-['›']">
      {children}
    </ul>
  );
}

export function OL({ children }: { children: ReactNode }) {
  return (
    <ol className="my-5 list-none space-y-2.5 text-[15px] leading-8 text-body [counter-reset:step] [&>li]:relative [&>li]:pl-10 [&>li]:[counter-increment:step] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-micro [&>li]:before:leading-8 [&>li]:before:tracking-label [&>li]:before:text-phosphor [&>li]:before:content-[counter(step,decimal-leading-zero)]">
      {children}
    </ol>
  );
}

export function A(props: ComponentProps<"a">) {
  return (
    <a
      className="text-phosphor underline decoration-line-accent underline-offset-4 hover:decoration-phosphor"
      {...props}
    />
  );
}
