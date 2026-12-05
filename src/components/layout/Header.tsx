"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n";
import { href, navItems } from "@/lib/paths";

type Props = { locale: Locale; dict: Dict["nav"]; name: string; initials: string; shortName: [string, string] };

export default function Header({ locale, dict, name, initials, shortName }: Props) {
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const rest = pathname.replace(/^\/(en|fa)/, "") || "";
  const other: Locale = locale === "en" ? "fa" : "en";
  const switchHref = `/${other}${rest}`;

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  const rememberLocale = () => {
    document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`;
  };

  const isActive = (path: string) => (path === "" ? rest === "" : rest === path || rest.startsWith(`${path}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-6 py-3.5">
        <Link href={href(locale)} className="flex items-center gap-3" aria-label={name}>
          <span className="bg-gradient-to-br from-[#22d3ee] via-[#7c4dff] to-[#c026d3] bg-clip-text font-display text-[26px] font-bold leading-none tracking-tighter text-transparent">
            {initials}
          </span>
          <span className="text-[13px] leading-tight text-soft">
            {shortName[0]}
            <br />
            {shortName[1]}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <Link
              key={n.key}
              href={href(locale, n.path)}
              aria-current={isActive(n.path) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-sm transition ${
                isActive(n.path) ? "bg-brand/20 text-fg ring-1 ring-brand/50" : "text-soft hover:text-fg"
              }`}
            >
              {dict[n.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={other}
            onClick={rememberLocale}
            aria-label={`${dict.language}: ${other === "fa" ? "فارسی" : "English"}`}
            className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-xs font-semibold text-soft transition hover:border-cyan hover:text-fg"
          >
            <span className={locale === "fa" ? "text-fg" : "opacity-60"}>FA</span>
            <span className="h-3 w-px bg-line" />
            <span className={locale === "en" ? "text-fg" : "opacity-60"}>EN</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dict.theme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-soft transition hover:border-cyan hover:text-fg"
          >
            {theme === "dark" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? dict.close : dict.menu}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line/60 bg-bg/95 px-6 py-4 lg:hidden">
          <ul className="mx-auto flex max-w-site flex-col gap-1">
            {navItems.map((n) => (
              <li key={n.key}>
                <Link
                  href={href(locale, n.path)}
                  aria-current={isActive(n.path) ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 text-base ${isActive(n.path) ? "bg-brand/20 text-fg" : "text-soft"}`}
                >
                  {dict[n.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
