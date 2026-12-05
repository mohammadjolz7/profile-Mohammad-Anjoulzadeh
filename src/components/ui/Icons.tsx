import { site } from "@content/site";

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const GithubIcon = () => (
  <svg {...base}><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" /></svg>
);
export const LinkedinIcon = () => (
  <svg {...base}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-2 4-2.4 4 0v3" /></svg>
);
export const TelegramIcon = () => (
  <svg {...base}><path d="M21 4L3 11l6 2 2 6 3-4 5 3z" /><path d="M9 13l12-9" /></svg>
);
export const YoutubeIcon = () => (
  <svg {...base}><rect x="3" y="6" width="18" height="12" rx="4" /><path d="M10 9.5v5l4.5-2.5z" /></svg>
);
export const XIcon = () => (
  <svg {...base}><path d="M5 5l14 14M19 5L5 19" /></svg>
);
export const ArrowIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={2} className="flip-rtl"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const DownloadIcon = () => (
  <svg {...base} width={16} height={16} strokeWidth={2}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
);
export const PlusIcon = () => (
  <svg {...base} width={13} height={13} strokeWidth={2.6}><path d="M12 5v14M5 12h14" /></svg>
);
export const CheckIcon = () => (
  <svg {...base} width={13} height={13} strokeWidth={2.6}><path d="M5 12l5 5 9-10" /></svg>
);
export const MailIcon = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 8l9 6 9-6" /></svg>
);
export const PinIcon = () => (
  <svg {...base}><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
);

const socialMap = {
  github: { Icon: GithubIcon, label: "GitHub" },
  linkedin: { Icon: LinkedinIcon, label: "LinkedIn" },
  telegram: { Icon: TelegramIcon, label: "Telegram" },
  youtube: { Icon: YoutubeIcon, label: "YouTube" },
  x: { Icon: XIcon, label: "X" },
} as const;

export function SocialIcons({ keys, className = "", onDark = false }: { keys?: (keyof typeof socialMap)[]; className?: string; onDark?: boolean }) {
  const list = keys ?? (Object.keys(socialMap) as (keyof typeof socialMap)[]);
  return (
    <div className={`flex gap-3 ${className}`}>
      {list.map((k) => {
        const { Icon, label } = socialMap[k];
        return (
          <a
            key={k}
            href={site.socials[k]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition hover:-translate-y-0.5 ${onDark ? "border-white/40 text-white hover:border-white hover:bg-white/10" : "border-line text-fg hover:border-cyan hover:text-cyan"}`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
