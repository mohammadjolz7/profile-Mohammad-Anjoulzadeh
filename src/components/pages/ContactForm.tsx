"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n";
import { EnvelopeMascot } from "@/components/characters";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ locale, dict }: { locale: Locale; dict: Dict["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "message", string>>>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""),
      locale,
    };

    const next: typeof errors = {};
    if (payload.name.trim().length < 2) next.name = dict.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) next.email = dict.errEmail;
    if (payload.message.trim().length < 10) next.message = dict.errMessage;
    setErrors(next);
    setServerError("");
    if (Object.keys(next).length) {
      (form.querySelector("[aria-invalid='true']") as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (res.status === 429) setServerError(dict.errRate);
      else if (res.status === 422) {
        const body = await res.json().catch(() => ({ fields: [] }));
        const f: typeof errors = {};
        if (body.fields?.includes("name")) f.name = dict.errName;
        if (body.fields?.includes("email")) f.email = dict.errEmail;
        if (body.fields?.includes("message")) f.message = dict.errMessage;
        setErrors(f);
      } else setServerError(dict.errServer);
    } catch {
      setServerError(dict.errServer);
    }
    setStatus("error");
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-[28px] border border-line bg-panel px-8 py-14 text-center">
        <EnvelopeMascot />
        <h2 className="font-display text-2xl font-bold">{dict.okTitle}</h2>
        <p className="text-soft">{dict.okText}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-lift rounded-full border border-brand px-6 py-2.5 text-sm font-semibold">
          {dict.again}
        </button>
      </div>
    );
  }

  const field = "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-base text-fg placeholder:text-muted/70 outline-none transition focus:border-cyan focus:ring-2 focus:ring-cyan/30 aria-[invalid=true]:border-[#f87171]";
  const labelCls = "mb-1.5 block text-sm font-medium text-soft";
  const errCls = "mt-1.5 text-[13px] text-[#f87171]";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 rounded-[28px] border border-line bg-panel p-7">
      <div>
        <label htmlFor="cf-name" className={labelCls}>{dict.name}</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" maxLength={80} className={field} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "cf-name-err" : undefined} />
        {errors.name && <p id="cf-name-err" className={errCls}>{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="cf-email" className={labelCls}>{dict.email}</label>
        <input id="cf-email" name="email" type="email" dir="ltr" autoComplete="email" maxLength={160} className={field} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "cf-email-err" : undefined} />
        {errors.email && <p id="cf-email-err" className={errCls}>{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="cf-message" className={labelCls}>{dict.message}</label>
        <textarea id="cf-message" name="message" rows={6} maxLength={4000} className={`${field} resize-y`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "cf-message-err" : undefined} />
        {errors.message && <p id="cf-message-err" className={errCls}>{errors.message}</p>}
      </div>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {serverError && <p role="alert" className="rounded-xl border border-[#f87171]/40 bg-[#f87171]/10 px-4 py-3 text-sm text-[#f87171]">{serverError}</p>}

      <button
        type="submit"
        id="cf-submit"
        disabled={status === "sending"}
        className="btn-lift inline-flex items-center justify-center gap-2.5 self-start rounded-full bg-gradient-to-br from-brand to-brand-light px-8 py-3.5 text-[15px] font-semibold text-white disabled:opacity-70"
      >
        {status === "sending" ? dict.sending : dict.send}
      </button>
    </form>
  );
}
