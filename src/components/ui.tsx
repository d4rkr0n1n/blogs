import type { ComponentProps, ReactNode } from "react";

/* Phosphor Terminal primitives. Reference: public/design-system.html */

function cx(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Label({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cx("text-micro uppercase tracking-label text-phosphor", className)}
      {...props}
    />
  );
}

/** Accent span for the highlighted half of a headline. */
export function Ph({ className, ...props }: ComponentProps<"span">) {
  return <span className={cx("text-phosphor", className)} {...props} />;
}

const buttonVariants = {
  primary:
    "bg-phosphor px-[22px] py-[15px] font-bold text-void hover:-translate-y-[3px] hover:bg-phosphor-hi",
  secondary:
    "border border-line-strong px-[22px] py-[15px] text-cream hover:border-phosphor",
  outline:
    "border border-phosphor px-4 py-2.5 text-micro text-phosphor hover:bg-phosphor hover:text-void",
} as const;

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof buttonVariants }) {
  return (
    <a
      className={cx(
        "inline-flex items-center gap-2.5 rounded-md text-[11px] uppercase transition duration-150",
        buttonVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Tag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cx(
        "border border-line-strong bg-chrome px-2.5 py-1.5 text-micro uppercase text-body",
        className,
      )}
      {...props}
    />
  );
}

export function StatusDot({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-micro uppercase text-faded">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-phosphor" />
      {children}
    </span>
  );
}

export function Card({
  index,
  icon,
  label,
  title,
  tags,
  children,
}: {
  index?: string;
  icon?: ReactNode;
  label?: string;
  title: string;
  tags?: string[];
  children?: ReactNode;
}) {
  return (
    <article className="rounded-lg border border-line bg-card p-[26px] transition duration-200 hover:-translate-y-[3px] hover:border-phosphor/55 hover:shadow-glow">
      {(icon || index) && (
        <div className="mb-9 flex items-start justify-between">
          {icon && (
            <div
              aria-hidden="true"
              className="grid size-[46px] place-items-center rounded-md border border-line-accent bg-tile text-phosphor"
            >
              {icon}
            </div>
          )}
          {index && (
            <span aria-hidden="true" className="font-display text-[44px] font-bold text-ghost">
              {index}
            </span>
          )}
        </div>
      )}
      {label && <Label className="tracking-[.15em]">{label}</Label>}
      <h3 className="my-3 text-[22px] normal-case leading-[1.15] tracking-card">{title}</h3>
      {children && <div className="text-xs leading-[1.7] text-muted">{children}</div>}
      {tags && tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
    </article>
  );
}

export function Terminal({
  title = "~/mridul/terminal",
  shell = "zsh",
  status = "interactive shell",
  children,
}: {
  title?: string;
  shell?: string;
  status?: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface/80 shadow-glow">
      <div className="flex h-[46px] items-center justify-between border-b border-line bg-chrome px-4 text-micro text-faded">
        <div aria-hidden="true" className="flex gap-[7px]">
          <i className="size-2.5 rounded-full bg-dot-red" />
          <i className="size-2.5 rounded-full bg-dot-amber" />
          <i className="size-2.5 rounded-full bg-dot-green" />
        </div>
        <span>{title}</span>
        <span className="text-dim">{shell}</span>
      </div>
      <div className="px-5 py-[18px] text-xs leading-loose text-body">{children}</div>
      <div className="flex justify-between border-t border-line bg-band px-5 py-2.5 text-micro uppercase tracking-[.15em] text-dim">
        <span>{status}</span>
        <span className="text-phosphor">
          <span aria-hidden="true">● </span>session active
        </span>
      </div>
    </div>
  );
}

export function Section({
  id,
  label,
  className,
  children,
}: {
  id?: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx("border-t border-line py-14", className)}>
      <Label>{label}</Label>
      {children}
    </section>
  );
}
