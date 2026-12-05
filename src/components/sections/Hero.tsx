import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n";
import { href } from "@/lib/paths";
import { btnOutline, btnPrimary } from "@/lib/ui";
import { site } from "@content/site";
import { Astronaut, Drone } from "@/components/characters";
import { ArrowIcon, DownloadIcon, SocialIcons } from "@/components/ui/Icons";

export default function Hero({ locale, dict }: { locale: Locale; dict: Dict }) {
  const h = dict.hero;
  const words = [...h.words, h.words[0]];
  const isFa = locale === "fa";
  return (
    <section id="top" className="mx-auto flex max-w-site flex-wrap items-center gap-10 px-6 pb-10 pt-10 md:pt-14">
      <div className="flex min-w-0 flex-1 basis-[440px] flex-col items-start gap-5">
        <span className="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] text-soft">
          <span className="pulse h-2 w-2 rounded-full bg-mint" />
          {h.available}
        </span>

        <div className="rise flex flex-col" style={{ animationDelay: ".1s" }}>
          <span className="font-display text-2xl font-medium text-soft">{h.hello}</span>
          <h1
            className={`name-grad font-display font-bold ${
              isFa ? "text-[clamp(44px,7vw,84px)] leading-[1.15]" : "text-[clamp(44px,7.4vw,92px)] leading-[0.98] tracking-tighter"
            }`}
            style={{ textWrap: "balance" } as React.CSSProperties}
          >
            {site.name[locale]}
          </h1>
        </div>

        <p className="rise font-display text-[22px] font-medium" style={{ animationDelay: ".2s" }}>
          {site.role[locale]}
        </p>

        <div className="rise flex items-center gap-2.5 font-mono text-[15px] text-cyan" style={{ animationDelay: ".25s" }}>
          <span className="text-violet">&gt;</span>
          <span className="text-soft">{h.building}</span>
          <div className="words" aria-live="off">
            <div>
              {words.map((w, i) => (
                <span key={i} aria-hidden={i === words.length - 1}>{w}</span>
              ))}
            </div>
          </div>
        </div>

        <p className="rise max-w-[460px] text-[17px] text-soft" style={{ animationDelay: ".3s" }}>
          {h.tagline}
        </p>

        <div className="rise flex flex-wrap gap-3.5" style={{ animationDelay: ".4s" }}>
          <a href={site.resume} download className={btnPrimary}>
            {h.resume} <DownloadIcon />
          </a>
          <Link href={href(locale, "/projects")} className={btnOutline}>
            {h.explore} <ArrowIcon />
          </Link>
        </div>

        <SocialIcons className="rise" keys={["github", "linkedin", "telegram", "youtube"]} />
      </div>

      {/* Stage: stays left-to-right in both languages because the pieces are positioned by hand. */}
      <div dir="ltr" className="relative h-[470px] min-w-0 flex-[1.15_1_460px] sm:h-[520px]">
        <div className="absolute inset-[6%_4%_8%_8%] rounded-[28px]" style={{ background: "radial-gradient(closest-side, rgb(42 31 138 / .5), transparent)" }} />
        <div className="spin-slow absolute left-[6%] top-[6%] h-[80%] w-[88%] rounded-full border border-dashed border-[#4b43a8]/50">
          <span className="absolute left-1/2 top-[-6px] -ml-1.5 h-3 w-3 rounded-[3px] bg-[#22d3ee] shadow-[0_0_16px_#22d3ee]" />
        </div>

        <div className="absolute left-[14%] top-[16%] w-[74%] overflow-hidden rounded-2xl border border-[#3a3470] bg-[#0b0a24] shadow-[0_30px_80px_-20px_rgba(76,47,217,.67)]">
          <div className="flex items-center gap-[7px] border-b border-[#2c2766] bg-[#12103a] px-3.5 py-[11px]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f7a]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
            <span className="ms-2.5 font-mono text-xs text-[#a9a4d6]">portfolio.tsx</span>
          </div>
          <div className="min-h-[178px] px-[18px] pb-5 pt-4 font-mono text-[12.5px] leading-[1.85] text-[#c9c5f0]">
            <div className="typed" style={{ ["--n" as string]: 36, animationDelay: ".6s" }}><span className="text-[#c084fc]">const</span> dev = {"{"}</div>
            <div className="typed pl-[2ch]" style={{ ["--n" as string]: 34, animationDelay: "2s" }}><span className="text-[#8be9fd]">name</span>: <span className="text-[#86efac]">&quot;Mohammad&quot;</span>,</div>
            <div className="typed pl-[2ch]" style={{ ["--n" as string]: 34, animationDelay: "3.4s" }}><span className="text-[#8be9fd]">stack</span>: [<span className="text-[#86efac]">&quot;React&quot;</span>, <span className="text-[#86efac]">&quot;Next&quot;</span>],</div>
            <div className="typed pl-[2ch]" style={{ ["--n" as string]: 34, animationDelay: "4.8s" }}><span className="text-[#8be9fd]">mode</span>: <span className="text-[#86efac]">&quot;create&quot;</span></div>
            <div className="typed" style={{ ["--n" as string]: 34, animationDelay: "6.2s" }}>{"};"}</div>
            <div className="typed" style={{ ["--n" as string]: 34, animationDelay: "7.6s" }}><span className="text-[#c084fc]">export default</span> dev<span className="caret text-[#22d3ee]">|</span></div>
          </div>
        </div>

        <div className="float absolute left-[30%] top-[2%] flex h-[62px] w-[62px] items-center justify-center rounded-2xl border border-[#22d3ee]/50 bg-[#0f0c2e]/90 shadow-[0_0_30px_-4px_rgba(34,211,238,.55)]">
          <svg width="38" height="38" viewBox="-12 -12 24 24" fill="none" stroke="#22d3ee" strokeWidth="1.2" aria-label="React" role="img">
            <g className="spin-slow"><ellipse rx="10" ry="4" /><ellipse rx="10" ry="4" transform="rotate(60)" /><ellipse rx="10" ry="4" transform="rotate(120)" /></g>
            <circle r="1.8" fill="#22d3ee" />
          </svg>
        </div>
        <div className="float2 absolute left-[52%] top-0 flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-[#4b43a8] bg-[#0f0c2e]/90 font-display text-[28px] font-bold text-white">N</div>
        <div className="float3 absolute left-[68%] top-[6%] flex h-[60px] w-[60px] items-center justify-center rounded-[14px] bg-[#2f74c0] font-display text-[22px] font-bold text-white shadow-[0_0_30px_-4px_#2f74c0]">TS</div>
        <div className="float absolute right-0 top-[20%] flex h-[60px] w-[60px] items-center justify-center rounded-[14px] border border-[#84cc16]/60 bg-[#0f0c2e]/90 font-display text-[22px] font-bold text-[#a3e635]">JS</div>
        <div className="float2 absolute right-0 top-[46%] rounded-2xl border border-[#3a3470] bg-[#14113f]/80 px-[18px] py-3.5 font-display text-[15px] leading-snug text-[#ece9ff]">
          {h.codeBox[0]}<br />{h.codeBox[1]}<br /><span className="text-[#22d3ee]">{h.codeBox[2]} →</span>
        </div>

        <div className="float3 absolute bottom-[2%] left-0"><Astronaut size={150} /></div>
        <div className="float2 absolute bottom-[4%] right-[6%]"><Drone size={112} /></div>

        <div className="absolute inset-x-[6%] bottom-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#7c4dff] to-transparent shadow-[0_0_30px_6px_rgba(124,77,255,.5)]" />
      </div>
    </section>
  );
}
