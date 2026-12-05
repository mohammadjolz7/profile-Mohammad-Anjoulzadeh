import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { PostMeta } from "@/lib/content";
import { href } from "@/lib/paths";

const covers: Record<PostMeta["cover"], string> = {
  network: "linear-gradient(135deg,#312e81,#0e7490)",
  code: "linear-gradient(135deg,#7c2d12,#6d28d9)",
  bars: "linear-gradient(135deg,#1e3a8a,#4c1d95)",
};

export function PostCover({ kind, height = 110 }: { kind: PostMeta["cover"]; height?: number }) {
  return (
    <div dir="ltr" className="flex items-center justify-center overflow-hidden" style={{ height, background: covers[kind] }} aria-hidden="true">
      {kind === "network" && (
        <svg viewBox="0 0 160 90" width="150">
          <g stroke="#8be9fd" strokeOpacity=".6" strokeWidth="1.4">
            <path d="M20 20L70 45M20 45L70 45M20 70L70 45M20 20L70 20M20 70L70 70M70 20L120 45M70 45L120 45M70 70L120 45M120 45L145 45" />
          </g>
          <g fill="#ecfeff">
            {[[20, 20], [20, 45], [20, 70], [70, 20], [70, 45], [70, 70], [120, 45]].map(([x, y], i) => (
              <circle key={i} className="nodepulse" cx={x} cy={y} r="4" style={{ animationDelay: `${-i * 0.3}s` }} />
            ))}
            <circle cx="146" cy="45" r="5" fill="#fde68a" />
          </g>
        </svg>
      )}
      {kind === "code" && (
        <div className="font-mono text-[44px] font-medium text-white">
          <span className="float inline-block">&lt;</span>
          <span className="caret mx-1 text-[#fde68a]">_</span>
          <span className="float2 inline-block">/&gt;</span>
        </div>
      )}
      {kind === "bars" && (
        <svg viewBox="0 0 150 80" width="140" className="mt-3">
          <g fill="#a78bfa">
            <rect className="step" x="10" y="52" width="22" height="26" rx="4" />
            <rect className="step" x="42" y="40" width="22" height="38" rx="4" style={{ animationDelay: "-.4s" }} />
            <rect className="step" x="74" y="26" width="22" height="52" rx="4" style={{ animationDelay: "-.8s" }} />
          </g>
          <rect className="step" x="106" y="10" width="22" height="68" rx="4" fill="#22d3ee" style={{ animationDelay: "-1.2s" }} />
        </svg>
      )}
    </div>
  );
}

export default function PostCard({ post, locale, dateLabel, minLabel }: { post: PostMeta; locale: Locale; dateLabel: string; minLabel: string }) {
  return (
    <Link href={href(locale, `/blog/${post.slug}`)} className="card-hover flex flex-col overflow-hidden rounded-2xl border border-line bg-panel text-fg">
      <PostCover kind={post.cover} />
      <div className="flex flex-col gap-1.5 px-4 pb-4 pt-3.5">
        <span className="text-xs text-muted">
          {dateLabel} · {post.minutes} {minLabel}
        </span>
        <h3 className="text-[15px] font-semibold leading-snug">{post.title}</h3>
      </div>
    </Link>
  );
}
