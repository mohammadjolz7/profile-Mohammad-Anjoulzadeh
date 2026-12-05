const chips = [
  { t: "Re", cls: "border-[#22d3ee]/50 bg-[#0f0c2e] text-[#22d3ee]" },
  { t: "TS", cls: "border-[#2f74c0] bg-[#2f74c0] text-white" },
  { t: "JS", cls: "border-[#84cc16]/60 bg-[#0f0c2e] text-[#a3e635]" },
  { t: "Nx", cls: "border-[#4b43a8] bg-[#0f0c2e] text-white" },
  { t: "Py", cls: "border-[#fbbf24]/50 bg-[#0f0c2e] text-[#fbbf24]" },
];

/** Five technology chips orbiting a "MZ" core. The chips counter-rotate so their text stays upright. */
export default function TechOrbit() {
  return (
    <div dir="ltr" className="relative mx-auto h-[240px] w-[240px]" aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 -ml-24 -mt-24 h-48 w-48 rounded-full border border-dashed border-[#4b43a8]/60" />
      <div className="absolute left-1/2 top-1/2 -ml-[52px] -mt-[52px] h-[104px] w-[104px] rounded-full border border-line" />
      <div className="float absolute left-1/2 top-1/2 -ml-8 -mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#22d3ee] via-[#7c4dff] to-[#c026d3] font-display text-[22px] font-bold text-white shadow-[0_0_40px_-4px_rgba(124,77,255,.8)]">
        MZ
      </div>
      <div className="spin absolute inset-0">
        {chips.map((c, i) => {
          const deg = i * 72;
          return (
            <div key={c.t} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transform: `rotate(${deg}deg) translateX(96px)` }}>
              <div style={{ transform: `rotate(${-deg}deg)` }}>
                <div className={`spin-r absolute -left-[22px] -top-[22px] flex h-11 w-11 items-center justify-center rounded-xl border font-display text-[15px] font-bold ${c.cls}`}>
                  {c.t}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
