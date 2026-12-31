import type { ReactNode } from "react";
import type { Tint } from "@/content/projects";

export const tints: Record<Tint, string> = {
  lav: "bg-lav",
  mint: "bg-mint",
  peach: "bg-peach",
  sky: "bg-sky",
  butter: "bg-butter",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-full ${className}`} aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
      </svg>
    </span>
  );
}

const button = "inline-flex min-h-14 items-center justify-center gap-3.5 rounded-full px-7 font-semibold whitespace-nowrap transition-colors";

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={`${button} bg-ink pr-3.5 text-white hover:bg-violet-deep max-sm:w-full`}>
      {children}
      <Arrow className="size-8 bg-lav text-ink" />
    </a>
  );
}

export function SecondaryLink({ href, download, children }: { href: string; download?: boolean; children: ReactNode }) {
  return (
    <a href={href} download={download} className={`${button} border border-[#8d84ab] bg-white hover:bg-lav max-sm:w-full`}>
      {children}
    </a>
  );
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap pt-20 sm:pt-28">
      <h2 id={`${id}-title`} className="max-w-[16em] text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] font-bold">
        {title}
      </h2>
      {intro && <p className="mt-3.5 max-w-xl text-lg text-body">{intro}</p>}
      {children}
    </section>
  );
}
