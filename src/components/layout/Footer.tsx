import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n";
import { href } from "@/lib/paths";
import { SocialIcons } from "@/components/ui/Icons";

type Props = { locale: Locale; dict: Dict; name: string; initials: string };

export default function Footer({ locale, dict, name, initials }: Props) {
  const links = [
    ["home", ""],
    ["about", "/about"],
    ["skills", "/skills"],
    ["projects", "/projects"],
    ["blog", "/blog"],
    ["news", "/news"],
    ["gallery", "/gallery"],
    ["contact", "/contact"],
  ] as const;
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto flex max-w-site flex-col gap-8 px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="bg-gradient-to-br from-[#22d3ee] via-[#7c4dff] to-[#c026d3] bg-clip-text font-display text-2xl font-bold tracking-tighter text-transparent">
              {initials}
            </span>
            <span className="text-sm leading-snug text-fg">
              {name}
              <br />
              <span className="text-[13px] text-muted">{dict.footer.tagline}</span>
            </span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {links.map(([k, p]) => (
              <Link key={k} href={href(locale, p)} className="transition hover:text-fg">
                {dict.nav[k]}
              </Link>
            ))}
          </nav>
          <SocialIcons />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted">
          <span>
            © {new Date().getFullYear()} {name}. {dict.footer.rights}
          </span>
          <span>{dict.footer.slogan} ❤</span>
        </div>
      </div>
    </footer>
  );
}
