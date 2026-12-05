"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n";

type Item = { id: string; src: string; title: string };

export default function GalleryGrid({ items, dict }: { items: Item[]; dict: Dict["gallery"] }) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setActive((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(document.documentElement.dir === "rtl" ? -1 : 1);
      if (e.key === "ArrowLeft") step(document.documentElement.dir === "rtl" ? 1 : -1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active, close, step]);

  const current = active === null ? null : items[active];

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            onClick={(e) => {
              lastFocus.current = e.currentTarget;
              setActive(i);
            }}
            aria-label={`${dict.open}: ${it.title}`}
            className="card-hover group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-panel text-start"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.src} alt="" loading="lazy" width={800} height={500} className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm font-medium text-white">{it.title}</span>
          </button>
        ))}
      </div>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={close}>
          <div className="relative max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.title} className="max-h-[78vh] w-full rounded-2xl object-contain" />
            <p className="mt-3 text-center text-base text-white">{current.title}</p>
            <div className="mt-3 flex items-center justify-center gap-3" dir="ltr">
              <button type="button" onClick={() => step(-1)} className="rounded-full border border-white/30 px-5 py-2 text-sm text-white hover:bg-white/10">{dict.prev}</button>
              <button ref={closeRef} type="button" onClick={close} className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#2a1a78]">{dict.close}</button>
              <button type="button" onClick={() => step(1)} className="rounded-full border border-white/30 px-5 py-2 text-sm text-white hover:bg-white/10">{dict.next}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
