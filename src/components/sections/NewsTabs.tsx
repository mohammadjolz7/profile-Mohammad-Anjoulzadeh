"use client";

import { useState } from "react";
import type { Dict } from "@/i18n";
import type { Locale } from "@/i18n/config";
import type { PostMeta } from "@/lib/content";
import PostCard from "./PostCard";
import { MedalMascot, NewsMascot, StarMascot, TrophyMascot } from "@/components/characters";

export type NewsView = { id: string; dateLabel: string; title: string; text: string };
export type HonorView = { id: string; kind: "trophy" | "medal" | "star"; year: string; title: string; org: string };
export type PostView = { post: PostMeta; dateLabel: string };

type Tab = "news" | "articles" | "honors";

const honorBg = {
  trophy: "linear-gradient(135deg,#78350f,#4c1d95)",
  medal: "linear-gradient(135deg,#1e3a8a,#0e7490)",
  star: "linear-gradient(135deg,#4c1d95,#9d174d)",
} as const;

export default function NewsTabs({
  locale,
  dict,
  minLabel,
  news,
  posts,
  honors,
  initial = "articles",
  showMascot = true,
}: {
  locale: Locale;
  dict: Dict["news"];
  minLabel: string;
  news: NewsView[];
  posts: PostView[];
  honors: HonorView[];
  initial?: Tab;
  showMascot?: boolean;
}) {
  const [tab, setTab] = useState<Tab>(initial);
  const tabs: [Tab, string][] = [
    ["news", dict.news],
    ["articles", dict.articles],
    ["honors", dict.honors],
  ];

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label={dict.title} className="flex flex-wrap gap-2.5">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            type="button"
            id={`tab-${key}`}
            aria-selected={tab === key}
            aria-controls={`panel-${key}`}
            onClick={() => setTab(key)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
              tab === key ? "border-transparent bg-gradient-to-br from-brand to-brand-light text-white" : "border-line bg-panel text-soft hover:border-cyan hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "news" && (
        <div role="tabpanel" id="panel-news" aria-labelledby="tab-news" className="flex flex-wrap items-center gap-8">
          <ol className="relative flex min-w-0 flex-[1_1_380px] flex-col ps-7">
            <span className="absolute bottom-2 start-[7px] top-2 w-0.5 bg-gradient-to-b from-[#22d3ee] via-brand to-transparent" aria-hidden="true" />
            {news.map((n, i) => (
              <li key={n.id} className="relative flex flex-col gap-1 pb-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute rounded-full ${
                    i === 0 ? "pulse -start-7 top-1 h-4 w-4 bg-[#22d3ee] shadow-[0_0_18px_#22d3ee]" : "-start-[26px] top-[5px] h-3 w-3 bg-brand"
                  }`}
                />
                <span className={`text-xs uppercase tracking-widest ${i === 0 ? "text-cyan" : "text-muted"}`}>
                  {i === 0 ? `${dict.latest} · ` : ""}
                  {n.dateLabel}
                </span>
                <h3 className="font-display text-[19px] font-semibold">{n.title}</h3>
                <p className="text-sm text-muted">{n.text}</p>
              </li>
            ))}
          </ol>
          {showMascot && (
            <div className="flex min-w-0 flex-[0_1_220px] justify-center">
              <NewsMascot className="float2" />
            </div>
          )}
        </div>
      )}

      {tab === "articles" && (
        <div role="tabpanel" id="panel-articles" aria-labelledby="tab-articles" className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-[18px]">
          {posts.map(({ post, dateLabel }) => (
            <PostCard key={post.slug} post={post} locale={locale} dateLabel={dateLabel} minLabel={minLabel} />
          ))}
        </div>
      )}

      {tab === "honors" && (
        <div role="tabpanel" id="panel-honors" aria-labelledby="tab-honors" className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-[18px]">
          {honors.map((h) => (
            <div key={h.id} className="card-hover flex flex-col overflow-hidden rounded-2xl border border-line bg-panel">
              <div dir="ltr" className="relative flex h-[150px] items-center justify-center overflow-hidden" style={{ background: honorBg[h.kind] }}>
                {h.kind === "trophy" && <TrophyMascot />}
                {h.kind === "medal" && <MedalMascot />}
                {h.kind === "star" && <StarMascot />}
              </div>
              <div className="flex flex-col gap-1 px-4 pb-4 pt-3.5">
                <span className="text-xs text-muted">{h.year}</span>
                <h3 className="font-display text-[17px] font-semibold">{h.title}</h3>
                <span className="text-[13px] text-muted">{h.org}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
