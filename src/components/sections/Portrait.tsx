import { Blob } from "@/components/characters";

/** The photo in a slowly rotating neon frame, with gems and a bouncing blob. */
export default function Portrait({ alt }: { alt: string }) {
  return (
    <div className="relative w-full max-w-[420px]">
      <div className="frame rounded-3xl p-[3px] shadow-[0_0_60px_-10px_rgba(124,77,255,.8)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/portrait.jpg" alt={alt} width={1158} height={735} className="block h-auto w-full rounded-[21px] bg-[#07061a]" />
      </div>
      <svg className="float absolute -left-3.5 -top-[18px]" width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2l9 8-9 12L3 10z" fill="#6d3df5" stroke="#a78bfa" strokeWidth="1" />
      </svg>
      <svg className="float2 absolute -right-3 top-[22%]" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2l9 8-9 12L3 10z" fill="#0e7490" stroke="#22d3ee" strokeWidth="1" />
      </svg>
      <div dir="ltr" className="absolute -bottom-[30px] right-3.5">
        <Blob />
      </div>
    </div>
  );
}
