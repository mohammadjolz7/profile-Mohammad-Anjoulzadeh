"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import en from "@/i18n/en";
import fa from "@/i18n/fa";
import { Astronaut } from "@/components/characters";

export default function NotFound() {
  const pathname = usePathname() || "";
  const locale = pathname.startsWith("/fa") ? "fa" : "en";
  const d = (locale === "fa" ? fa : en).notFound;
  const home = (locale === "fa" ? fa : en).common.backHome;
  return (
    <section className="mx-auto flex max-w-site flex-col items-center gap-6 px-6 py-24 text-center">
      <Astronaut size={170} className="float" label="" />
      <p className="font-display text-7xl font-bold text-violet">404</p>
      <h1 className="font-display text-3xl font-bold">{d.title}</h1>
      <p className="max-w-md text-soft">{d.text}</p>
      <Link
        href={`/${locale}`}
        className="btn-lift rounded-full bg-gradient-to-br from-brand to-brand-light px-7 py-3.5 text-sm font-semibold text-white"
      >
        {home}
      </Link>
    </section>
  );
}
