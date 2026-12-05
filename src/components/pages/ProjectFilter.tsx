"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n";
import type { Project, ProjectType } from "@/lib/content";
import ProjectCard from "@/components/sections/ProjectCard";

export default function ProjectFilter({ projects, locale, dict }: { projects: Project[]; locale: Locale; dict: Dict["projects"] }) {
  const [filter, setFilter] = useState<"all" | ProjectType>("all");
  const types = Array.from(new Set(projects.map((p) => p.type)));
  const chips: ["all" | ProjectType, string][] = [["all", dict.all], ...types.map((t) => [t, dict[t]] as [ProjectType, string])];
  const shown = filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2.5" role="group" aria-label={dict.pageTitle}>
        {chips.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
              filter === key ? "border-transparent bg-gradient-to-br from-brand to-brand-light text-white" : "border-line bg-panel text-soft hover:border-cyan hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} />
        ))}
      </div>
    </div>
  );
}
