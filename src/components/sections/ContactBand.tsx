import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n";
import { href } from "@/lib/paths";
import { Rocket } from "@/components/characters";
import { ArrowIcon, SocialIcons } from "@/components/ui/Icons";

export default function ContactBand({ locale, dict }: { locale: Locale; dict: Dict }) {
  return (
    <section id="contact" className="mx-auto max-w-site px-6 pb-12 pt-6">
      <div className="relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[28px] border border-[#3a3470] bg-gradient-to-br from-[#1a1450] via-[#2a1a78] to-[#4c1d95] px-9 py-12 text-white">
        <div dir="ltr" className="fly pointer-events-none absolute top-3.5 z-0 w-[84px]" aria-hidden="true">
          <Rocket size={84} label="" />
        </div>
        <div className="relative z-[1] flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
          <h2 className="font-display text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.1] tracking-tight">{dict.contact.title}</h2>
          <p className="max-w-[460px] text-base text-[#d6d1ff]">{dict.contact.sub}</p>
        </div>
        <div className="relative z-[1] flex flex-col items-start gap-4">
          <Link
            href={href(locale, "/contact")}
            className="btn-lift inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-base font-bold text-[#2a1a78]"
          >
            {dict.common.contactMe} <ArrowIcon />
          </Link>
          <SocialIcons keys={["github", "linkedin", "telegram"]} onDark />
        </div>
      </div>
    </section>
  );
}
