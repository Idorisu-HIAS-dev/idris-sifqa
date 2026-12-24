"use client";
import { useEffect, useRef, useState } from "react";
import { NAME_PATHS } from "@/lib/logo";

/* Animasi nama, tampil sekali per sesi */
export default function Preloader() {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);
  const [hide, setHide] = useState(false);
  const [pct, setPct] = useState(0);
  const started = useRef(null);

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    if (started.current === null) {
      let seen = false;
      try { seen = sessionStorage.getItem("pl") === "1"; sessionStorage.setItem("pl", "1"); } catch (e) {}
      started.current = !seen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    if (!started.current) { setGone(true); return; }
    p.querySelectorAll("path").forEach((x) => x.style.setProperty("--len", Math.ceil(x.getTotalLength())));
    const t0 = performance.now(), D = 3200;
    let raf, timer;
    const f = (now) => {
      const k = Math.min(1, Math.max(0, now - t0) / D);
      setPct(Math.round(k * 100));
      if (k < 1) raf = requestAnimationFrame(f);
      else { setHide(true); timer = setTimeout(() => setGone(true), 800); }
    };
    f(t0);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  }, []);

  if (gone) return null;
  return (
    <div id="preloader" ref={ref} className={hide ? "hide" : undefined} onClick={() => setGone(true)} role="status" aria-live="polite" aria-label="Loading">
      <svg viewBox="-8 -2 911 209" aria-hidden="true">
        <g id="nameLogo">
          {NAME_PATHS.map((d, i) => <path key={i} style={{ "--i": i }} d={d} />)}
        </g>
      </svg>
      <div className="pct" id="pct">{pct}%</div>
    </div>
  );
}
