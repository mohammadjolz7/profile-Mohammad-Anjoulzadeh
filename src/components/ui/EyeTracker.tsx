"use client";

import { useEffect } from "react";

/** Writes the pointer position to --ex / --ey on <html>; every character's eyes read those variables. */
export default function EyeTracker() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        root.style.setProperty("--ex", (x * 9).toFixed(2));
        root.style.setProperty("--ey", (y * 5).toFixed(2));
      });
    };
    const onLeave = () => {
      root.style.setProperty("--ex", "0");
      root.style.setProperty("--ey", "0");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
