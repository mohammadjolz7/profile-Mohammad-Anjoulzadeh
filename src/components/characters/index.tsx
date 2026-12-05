import type { CSSProperties } from "react";

type SvgProps = { className?: string; size?: number; label?: string };

/* Every character is plain SVG. Animations live in globals.css (classes: float, blink, wave, eyes ...). */

export function Astronaut({ size = 150, className, label = "Animated astronaut mascot" }: SvgProps) {
  return (
    <svg viewBox="0 0 170 210" width={size} className={className} role="img" aria-label={label}>
      <defs>
        <linearGradient id="astro-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9b4e6" />
        </linearGradient>
        <radialGradient id="astro-visor" cx=".4" cy=".3" r=".9">
          <stop offset="0" stopColor="#2b2a6e" />
          <stop offset="1" stopColor="#0a0925" />
        </radialGradient>
      </defs>
      <line x1="80" y1="14" x2="80" y2="30" stroke="#a9a4d6" strokeWidth="3" />
      <circle cx="80" cy="11" r="6" fill="#22d3ee" className="pulse" />
      <rect x="42" y="100" width="76" height="70" rx="30" fill="url(#astro-shell)" />
      <rect x="66" y="122" width="28" height="18" rx="6" fill="#7c4dff" />
      <rect x="22" y="108" width="24" height="48" rx="12" fill="url(#astro-shell)" />
      <g className="wave">
        <rect x="112" y="108" width="24" height="48" rx="12" fill="url(#astro-shell)" />
        <circle cx="124" cy="154" r="9" fill="#7c4dff" />
      </g>
      <rect x="50" y="160" width="24" height="40" rx="12" fill="url(#astro-shell)" />
      <rect x="86" y="160" width="24" height="40" rx="12" fill="url(#astro-shell)" />
      <circle cx="80" cy="66" r="48" fill="url(#astro-shell)" />
      <rect x="42" y="42" width="76" height="52" rx="26" fill="url(#astro-visor)" />
      <g className="eyes">
        <rect className="blink" x="58" y="58" width="12" height="18" rx="6" fill="#22d3ee" />
        <rect className="blink" x="90" y="58" width="12" height="18" rx="6" fill="#22d3ee" />
      </g>
      <path d="M50 52c6-6 16-8 24-8" stroke="#ffffff55" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Drone({ size = 112, className, label = "Small hovering drone mascot" }: SvgProps) {
  return (
    <svg viewBox="0 0 120 90" width={size} className={className} role="img" aria-label={label}>
      <defs>
        <linearGradient id="drone-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#5b34d6" />
        </linearGradient>
      </defs>
      <rect className="rotor" x="6" y="12" width="36" height="5" rx="2.5" fill="#ece9ff" />
      <rect className="rotor" x="78" y="12" width="36" height="5" rx="2.5" fill="#ece9ff" />
      <rect x="21" y="17" width="4" height="14" fill="#a9a4d6" />
      <rect x="95" y="17" width="4" height="14" fill="#a9a4d6" />
      <ellipse cx="60" cy="46" rx="42" ry="26" fill="url(#drone-body)" />
      <ellipse cx="60" cy="46" rx="28" ry="16" fill="#0a0925" />
      <circle className="blink" cx="60" cy="46" r="8" fill="#22d3ee" />
      <path className="pulse" d="M44 72h32l8 16H36z" fill="#22d3ee33" />
    </svg>
  );
}

export function Blob({ size = 78, className, label = "Bouncing blob mascot" }: SvgProps) {
  return (
    <svg viewBox="0 0 90 80" width={size} className={className} role="img" aria-label={label}>
      <ellipse cx="45" cy="76" rx="26" ry="4" fill="#00000066" />
      <g className="squash">
        <path d="M12 66c-4-26 8-52 33-52s37 26 33 52z" fill="#c026d3" />
        <path d="M18 36c4-14 14-20 26-20" stroke="#ffffff66" strokeWidth="4" strokeLinecap="round" fill="none" />
        <g className="eyes">
          <circle className="blink" cx="34" cy="44" r="6" fill="#ffffff" />
          <circle className="blink" cx="58" cy="44" r="6" fill="#ffffff" />
          <circle cx="35" cy="45" r="3" fill="#1a1450" />
          <circle cx="59" cy="45" r="3" fill="#1a1450" />
        </g>
        <path d="M38 56q7 6 14 0" stroke="#1a1450" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

export function PlantMascot({ size = 140, className, label = "Plant mascot swaying in its pot" }: SvgProps) {
  return (
    <svg viewBox="0 0 140 160" width={size} className={className} role="img" aria-label={label}>
      <g className="sway" style={{ animationDuration: "5s" }}>
        <path d="M70 100C70 62 48 38 16 34c0 34 24 62 54 66z" fill="#34d399" />
      </g>
      <g className="sway2">
        <path d="M70 100C70 58 94 30 126 24c0 38-26 68-56 76z" fill="#6ee7b7" />
      </g>
      <g className="sway">
        <path d="M70 100V58c0-18 8-30 18-38-3 18-8 30-18 38z" fill="#a7f3d0" />
      </g>
      <circle className="twinkle" cx="22" cy="18" r="3" fill="#fde68a" />
      <circle className="twinkle" cx="122" cy="52" r="2.5" fill="#fde68a" style={{ animationDelay: "-1.5s" }} />
      <path d="M40 100h60l-8 50H48z" fill="#c2410c" />
      <rect x="36" y="94" width="68" height="12" rx="4" fill="#ea580c" />
      <g className="eyes">
        <circle className="blink" cx="58" cy="122" r="4.5" fill="#1a1450" />
        <circle className="blink" cx="82" cy="122" r="4.5" fill="#1a1450" />
      </g>
      <path d="M62 134q8 7 16 0" stroke="#1a1450" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="50" cy="132" r="4" fill="#fb923c88" />
      <circle cx="90" cy="132" r="4" fill="#fb923c88" />
    </svg>
  );
}

export function CalendarMascot({ size = 140, className, label = "Calendar mascot that checks off a booking" }: SvgProps) {
  return (
    <svg viewBox="0 0 150 160" width={size} className={className} role="img" aria-label={label}>
      <rect x="18" y="26" width="114" height="100" rx="14" fill="#14113f" stroke="#7c4dff" strokeWidth="2" />
      <path d="M18 40a14 14 0 0 1 14-14h86a14 14 0 0 1 14 14v14H18z" fill="#6d3df5" />
      <rect x="46" y="14" width="8" height="22" rx="4" fill="#ece9ff" />
      <rect x="96" y="14" width="8" height="22" rx="4" fill="#ece9ff" />
      <g className="eyes">
        <rect className="blink" x="52" y="68" width="10" height="16" rx="5" fill="#22d3ee" />
        <rect className="blink" x="88" y="68" width="10" height="16" rx="5" fill="#22d3ee" />
      </g>
      <path d="M64 96q11 9 22 0" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path className="draw" d="M104 100l8 8 14-16" stroke="#34d399" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="44" y="126" width="10" height="20" rx="5" fill="#a78bfa" />
      <rect x="96" y="126" width="10" height="20" rx="5" fill="#a78bfa" />
    </svg>
  );
}

export function BrowserMascot({ size = 140, className, label = "Browser window mascot with a moving cursor" }: SvgProps) {
  return (
    <svg viewBox="0 0 150 150" width={size} className={className} role="img" aria-label={label}>
      <rect x="12" y="22" width="126" height="98" rx="12" fill="#0b0a24" stroke="#22d3ee" strokeWidth="2" />
      <path d="M12 34a12 12 0 0 1 12-12h102a12 12 0 0 1 12 12v8H12z" fill="#12103a" />
      <circle cx="26" cy="32" r="3" fill="#ff5f7a" />
      <circle cx="36" cy="32" r="3" fill="#fbbf24" />
      <circle cx="46" cy="32" r="3" fill="#34d399" />
      <g className="eyes">
        <rect className="blink" x="46" y="58" width="10" height="16" rx="5" fill="#a78bfa" />
        <rect className="blink" x="94" y="58" width="10" height="16" rx="5" fill="#a78bfa" />
      </g>
      <path d="M62 88q13 10 26 0" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" fill="none" />
      <g className="cursor-move">
        <path d="M96 98l0 22 6-5 4 9 4-2-4-9 8 0z" fill="#ffffff" stroke="#0b0a24" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      <rect x="52" y="120" width="10" height="16" rx="5" fill="#22d3ee" />
      <rect x="88" y="120" width="10" height="16" rx="5" fill="#22d3ee" />
    </svg>
  );
}

export function NewsMascot({ size = 180, className, label = "Newspaper mascot with moving eyes" }: SvgProps) {
  return (
    <svg viewBox="0 0 150 150" width={size} className={className} role="img" aria-label={label}>
      <rect x="22" y="22" width="106" height="110" rx="12" fill="#ece9ff" />
      <rect x="34" y="34" width="46" height="8" rx="4" fill="#6d3df5" />
      <rect x="34" y="104" width="82" height="5" rx="2.5" fill="#b9b4e6" />
      <rect x="34" y="116" width="60" height="5" rx="2.5" fill="#b9b4e6" />
      <g className="eyes">
        <circle className="blink" cx="56" cy="72" r="9" fill="#ffffff" stroke="#1a1450" strokeWidth="2.5" />
        <circle className="blink" cx="94" cy="72" r="9" fill="#ffffff" stroke="#1a1450" strokeWidth="2.5" />
        <circle cx="57" cy="73" r="4" fill="#1a1450" />
        <circle cx="95" cy="73" r="4" fill="#1a1450" />
      </g>
      <path d="M62 90q13 9 26 0" stroke="#1a1450" strokeWidth="3" strokeLinecap="round" fill="none" />
      <g className="swing">
        <path d="M126 20l16-8v22z" fill="#fbbf24" />
        <path className="pulse" d="M146 14l8-4M146 22h10M146 30l8 4" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function TrophyMascot({ size = 110, className, label = "Trophy mascot" }: SvgProps) {
  return (
    <svg viewBox="0 0 120 130" width={size} className={className} role="img" aria-label={label}>
      <g className="float">
        <path d="M34 18H20c0 16 8 26 18 28M86 18h14c0 16-8 26-18 28" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M34 12h52v34c0 18-10 30-26 32-16-2-26-14-26-32z" fill="#fbbf24" />
        <path d="M42 20v26c0 10 4 18 10 22" stroke="#fff7c2" strokeWidth="4" strokeLinecap="round" fill="none" />
        <g className="eyes">
          <circle className="blink" cx="50" cy="40" r="4" fill="#1a1450" />
          <circle className="blink" cx="70" cy="40" r="4" fill="#1a1450" />
        </g>
        <path d="M52 52q8 6 16 0" stroke="#1a1450" strokeWidth="3" strokeLinecap="round" fill="none" />
        <rect x="54" y="76" width="12" height="16" fill="#f59e0b" />
        <rect x="38" y="92" width="44" height="12" rx="4" fill="#b45309" />
      </g>
      <path className="twinkle" d="M12 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff7c2" />
      <path className="twinkle" style={{ animationDelay: "-1.6s" }} d="M104 74l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" fill="#fff7c2" />
    </svg>
  );
}

export function MedalMascot({ size = 110, className, label = "Medal mascot swinging on its ribbon" }: SvgProps) {
  return (
    <svg viewBox="0 0 120 130" width={size} className={className} role="img" aria-label={label}>
      <g className="swing">
        <path d="M40 6h18l12 40H52zM80 6H62l-12 40h18z" fill="#2563eb" />
        <circle cx="60" cy="78" r="32" fill="#e5e7eb" />
        <circle cx="60" cy="78" r="25" fill="#9ca3af" />
        <circle cx="60" cy="78" r="25" fill="none" stroke="#f3f4f6" strokeWidth="3" strokeDasharray="4 5" />
        <g className="eyes">
          <circle className="blink" cx="51" cy="74" r="4" fill="#1a1450" />
          <circle className="blink" cx="69" cy="74" r="4" fill="#1a1450" />
        </g>
        <path d="M52 85q8 6 16 0" stroke="#1a1450" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <path className="twinkle" d="M104 30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#bfdbfe" />
    </svg>
  );
}

export function StarMascot({ size = 110, className, label = "Star badge mascot spinning gently" }: SvgProps) {
  return (
    <svg viewBox="0 0 120 130" width={size} className={className} role="img" aria-label={label}>
      <g className="float2">
        <g className="spin-slow pivot">
          <path d="M60 10l14 32 34 4-26 22 8 34-30-18-30 18 8-34L12 46l34-4z" fill="#c084fc" />
        </g>
        <circle cx="60" cy="66" r="22" fill="#4c1d95" />
        <g className="eyes">
          <circle className="blink" cx="52" cy="62" r="4" fill="#ffffff" />
          <circle className="blink" cx="68" cy="62" r="4" fill="#ffffff" />
        </g>
        <path d="M53 73q7 5 14 0" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <path className="twinkle" d="M14 96l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#e9d5ff" />
    </svg>
  );
}

export function MiniTrophy({ size = 38, className, label = "Tiny trophy character" }: SvgProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} className={className} role="img" aria-label={label}>
      <g className="float2">
        <path d="M12 8h16v10c0 6-3 9-8 10-5-1-8-4-8-10z" fill="#fbbf24" />
        <path d="M12 11H7c0 5 2 8 6 9M28 11h5c0 5-2 8-6 9" stroke="#fbbf24" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="18" y="28" width="4" height="5" fill="#f59e0b" />
        <rect x="13" y="33" width="14" height="4" rx="2" fill="#b45309" />
        <circle className="blink" cx="17" cy="16" r="1.7" fill="#1a1450" />
        <circle className="blink" cx="23" cy="16" r="1.7" fill="#1a1450" />
      </g>
    </svg>
  );
}

export function LiveBot({ size = 38, className, label = "Tiny live robot with a green dot" }: SvgProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} className={className} role="img" aria-label={label}>
      <line x1="20" y1="4" x2="20" y2="10" stroke="#a9a4d6" strokeWidth="2" />
      <circle cx="20" cy="4" r="2.5" fill="#22d3ee" />
      <rect x="6" y="10" width="28" height="22" rx="9" fill="#ece9ff" />
      <rect x="10" y="15" width="20" height="12" rx="6" fill="#0a0925" />
      <rect className="blink" x="14" y="18" width="4" height="6" rx="2" fill="#22d3ee" />
      <rect className="blink" x="22" y="18" width="4" height="6" rx="2" fill="#22d3ee" />
      <circle className="ping" cx="33" cy="9" r="4.5" fill="#34d399" />
      <circle cx="33" cy="9" r="4.5" fill="#34d399" stroke="#0b0a24" strokeWidth="2" />
    </svg>
  );
}

export function Rocket({ size = 84, className, label = "Rocket flying across the banner", style }: SvgProps & { style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 60" width={size} className={className} style={style} role="img" aria-label={label}>
      <path className="flame" d="M18 24L2 30l16 6z" fill="#fbbf24" />
      <path className="flame" d="M18 27L8 30l10 3z" fill="#ffffff" style={{ animationDelay: "-.1s" }} />
      <path d="M18 18h40c18 0 34 6 42 12-8 6-24 12-42 12H18z" fill="#ece9ff" />
      <path d="M80 18c10 3 18 8 22 12-4 4-12 9-22 12z" fill="#ef4444" />
      <circle cx="62" cy="30" r="8" fill="#0a0925" stroke="#22d3ee" strokeWidth="3" />
      <path d="M26 18l-8-12h16l12 12zM26 42l-8 12h16l12-12z" fill="#7c4dff" />
    </svg>
  );
}

export function EnvelopeMascot({ size = 120, className, label = "Happy envelope mascot" }: SvgProps) {
  return (
    <svg viewBox="0 0 140 120" width={size} className={className} role="img" aria-label={label}>
      <g className="float">
        <rect x="14" y="26" width="112" height="76" rx="12" fill="#ece9ff" />
        <path d="M14 38l56 34 56-34" stroke="#a78bfa" strokeWidth="4" fill="none" strokeLinejoin="round" />
        <g className="eyes">
          <circle className="blink" cx="54" cy="70" r="5" fill="#1a1450" />
          <circle className="blink" cx="86" cy="70" r="5" fill="#1a1450" />
        </g>
        <path d="M60 84q10 8 20 0" stroke="#1a1450" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <circle cx="44" cy="82" r="5" fill="#f9a8d4" />
        <circle cx="96" cy="82" r="5" fill="#f9a8d4" />
      </g>
      <path className="twinkle" d="M118 12l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fde68a" />
      <path className="twinkle" style={{ animationDelay: "-2s" }} d="M18 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#8be9fd" />
    </svg>
  );
}
