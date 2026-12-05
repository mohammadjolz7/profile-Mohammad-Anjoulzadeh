import type { Dict } from "@/i18n";
import { site } from "@content/site";

type Skill = (typeof site.skills)[number];

export default function SkillBars({ dict, skills = site.skills }: { dict: Dict["skills"]; skills?: Skill[] }) {
  return (
    <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-9 gap-y-5">
      {skills.map((s, i) => {
        const advanced = s.level >= 85;
        return (
          <div key={s.name} className="flex flex-col gap-2">
            <div className="flex justify-between text-[15px]">
              <span dir="ltr">{s.name}</span>
              <span className={`text-[13px] ${advanced ? "text-cyan" : "text-violet"}`}>
                {advanced ? dict.advanced : dict.intermediate}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded bg-line/50" role="progressbar" aria-label={s.name} aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="grow h-full rounded"
                style={{
                  width: `${s.level}%`,
                  animationDelay: `${0.4 + i * 0.1}s`,
                  background: advanced ? "linear-gradient(90deg,#6d3df5,#22d3ee)" : "#6d3df5",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
