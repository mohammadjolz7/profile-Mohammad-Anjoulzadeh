import type { ReactNode } from "react";

export default function PageHeading({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <header className="mx-auto flex max-w-site flex-col gap-3 px-6 pb-6 pt-12">
      <h1 className="flex items-center gap-4 font-display text-[clamp(34px,5vw,52px)] font-bold leading-tight tracking-tight">
        {title}
        <span className="hidden h-0.5 w-16 bg-gradient-to-r from-violet to-transparent sm:block" aria-hidden="true" />
      </h1>
      {sub && <p className="max-w-2xl text-lg text-soft">{sub}</p>}
      {children}
    </header>
  );
}
