"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { CheckIcon, PlusIcon } from "@/components/ui/Icons";
import { LiveBot, MiniTrophy } from "@/components/characters";

type Person = { name: string; initial: string };
type Props = {
  locale: Locale;
  labels: { followers: string; collaborators: string; finished: string; inProgress: string; follow: string; following: string; live: string };
  followers: number;
  people: Person[];
  finished: number;
  inProgress: number;
};

const avatarColors = [
  "linear-gradient(135deg,#6d3df5,#a78bfa)",
  "linear-gradient(135deg,#0e7490,#22d3ee)",
  "linear-gradient(135deg,#9d174d,#e879f9)",
];

function Counter({ value, locale, className }: { value: number; locale: Locale; className: string }) {
  return (
    <span
      dir="ltr"
      className={`count ${locale === "fa" ? "count-fa" : ""} font-display text-[40px] font-bold leading-none ${className}`}
      style={{ ["--v" as string]: value } as CSSProperties}
      aria-label={String(value)}
    />
  );
}

export default function StatsGrid({ locale, labels, followers, people, finished, inProgress }: Props) {
  const [count, setCount] = useState(followers);
  const [following, setFollowing] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/follow", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive && d) {
          setCount(d.count);
          setFollowing(Boolean(d.following));
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const toggle = async () => {
    if (busy) return;
    setBusy(true);
    const next = !following;
    setFollowing(next);
    setCount((c) => c + (next ? 1 : -1));
    try {
      const res = await fetch("/api/follow", { method: next ? "POST" : "DELETE" });
      if (!res.ok) throw new Error("bad status");
      const d = await res.json();
      setCount(d.count);
      setFollowing(d.following);
    } catch {
      setFollowing(!next);
      setCount((c) => c + (next ? -1 : 1));
    } finally {
      setBusy(false);
    }
  };

  const card = "card-hover flex min-w-0 flex-col gap-3 rounded-[18px] border border-line bg-surface p-[18px]";
  const label = "text-sm font-medium text-fg";

  return (
    <div className="grid w-full max-w-[540px] grid-cols-1 gap-3.5 sm:grid-cols-2">
      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <Counter value={count} locale={locale} className="text-cyan" />
          <button
            type="button"
            id="follow-button"
            onClick={toggle}
            aria-pressed={following}
            disabled={busy}
            className={`btn-lift inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold disabled:opacity-70 ${
              following ? "border border-mint bg-panel text-mint" : "border border-transparent bg-gradient-to-br from-brand to-brand-light text-white"
            }`}
          >
            {following ? <CheckIcon /> : <PlusIcon />}
            {following ? labels.following : labels.follow}
          </button>
        </div>
        <span className={label}>{labels.followers}</span>
      </div>

      <div className={card}>
        <div className="flex items-center justify-between gap-2.5">
          <Counter value={people.length} locale={locale} className="text-violet" />
          <div className="flex ps-2.5">
            {people.map((p, i) => (
              <span
                key={p.name}
                title={p.name}
                className="float -ms-2.5 flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-panel text-xs font-semibold text-white"
                style={{ background: avatarColors[i % avatarColors.length], animationDelay: `${-i * 1.5}s` }}
              >
                {p.initial}
              </span>
            ))}
          </div>
        </div>
        <span className={label}>{labels.collaborators}</span>
        <div className="flex flex-wrap gap-1.5">
          {people.map((p, i) => (
            <span key={p.name} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/60 py-[3px] pe-2.5 ps-1 text-xs text-soft">
              <span className="flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ background: avatarColors[i % avatarColors.length] }}>
                {p.initial}
              </span>
              {p.name}
            </span>
          ))}
        </div>
      </div>

      <div className={card}>
        <div className="flex items-center justify-between gap-2.5">
          <Counter value={finished} locale={locale} className="text-mint" />
          <MiniTrophy />
        </div>
        <span className={label}>{labels.finished}</span>
      </div>

      <div className={card}>
        <div className="flex items-center justify-between gap-2.5">
          <Counter value={inProgress} locale={locale} className="text-[#e879f9]" />
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-mint">
            <LiveBot />
            {labels.live}
          </span>
        </div>
        <span className={label}>{labels.inProgress}</span>
      </div>
    </div>
  );
}
