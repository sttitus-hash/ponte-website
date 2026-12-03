import type { ReactNode } from "react";

/** Plain reading layout for policy pages (privacy, referral terms). */
export function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-[760px] px-5 pb-24 pt-[140px] text-cream lg:pt-[180px]">
      <p className="text-mono-12 text-grey">{eyebrow}</p>
      <h1 className="text-h2 mt-4 text-gradient-light">{title}</h1>
      <p className="mt-4 text-mono-12 normal-case tracking-normal text-grey">Last updated: {updated}</p>
      <div className="legal mt-12 space-y-10 text-[16px] leading-[1.7] text-cream/90">{children}</div>
    </article>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-[22px] font-medium leading-tight text-white">{title}</h2>
      {children}
    </section>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-lime">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
