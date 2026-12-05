import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n";
import type { Project } from "@/lib/content";
import { href } from "@/lib/paths";
import { ArrowIcon } from "@/components/ui/Icons";
import { BrowserMascot, CalendarMascot, PlantMascot } from "@/components/characters";

const bg: Record<Project["mascot"], string> = {
  plant: "linear-gradient(160deg,#134e4a,#0b3b2e 60%,#07061a)",
  calendar: "linear-gradient(160deg,#3b1d78,#1a1450 60%,#07061a)",
  browser: "linear-gradient(160deg,#0e3a6e,#1a1450 60%,#07061a)",
};

export function Mascot({ kind, size = 140 }: { kind: Project["mascot"]; size?: number }) {
  if (kind === "plant") return <PlantMascot size={size} />;
  if (kind === "calendar") return <CalendarMascot size={size} className="float2" />;
  return <BrowserMascot size={size} className="float3" />;
}

export default function ProjectCard({ project, locale, dict }: { project: Project; locale: Locale; dict: Dict["projects"] }) {
  const typeLabel = dict[project.type];
  const status = project.status === "finished" ? dict.finished : dict.inProgress;
  return (
    <Link
      href={href(locale, `/projects/${project.slug}`)}
      className="card-hover flex flex-col overflow-hidden rounded-[20px] border border-line bg-surface text-fg"
    >
      <div className={`relative flex h-[190px] justify-center overflow-hidden ${project.mascot === "plant" ? "items-end" : "items-center"}`} style={{ background: bg[project.mascot] }}>
        <span className="absolute end-3 top-3 rounded-full border border-[#3a3470] bg-[#07061a]/80 px-2.5 py-1 text-[11px] text-[#c9c5f0]">{typeLabel}</span>
        <span
          className={`absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            project.status === "finished" ? "bg-mint/15 text-mint" : "bg-[#e879f9]/15 text-[#f0abfc]"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${project.status === "finished" ? "bg-mint" : "pulse bg-[#e879f9]"}`} />
          {status}
        </span>
        <Mascot kind={project.mascot} />
      </div>
      <div className="flex items-center justify-between gap-3 px-[18px] pb-[18px] pt-4">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold">{project.title[locale]}</h3>
          <p className="truncate text-[13px] text-muted">{project.tagline[locale]}</p>
        </div>
        <span className="go flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[#4b43a8]">
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
