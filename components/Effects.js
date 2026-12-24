"use client";
import { useEffect } from "react";

/* Sorotan kursor + kartu miring 3D (hanya untuk mouse) */
export default function Effects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let card = null;
    const reset = () => { if (card) card.style.rotate = ""; card = null; };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      const panel = e.target.closest(".hm, .pn");
      if (panel) {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", e.clientX - r.left + "px");
        panel.style.setProperty("--my", e.clientY - r.top + "px");
      }
      const next = e.target.closest(".cd, .gc");
      if (next !== card) reset();
      card = next;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.rotate = -y + " " + x + " 0 " + Math.min(1, Math.hypot(x, y) * 2) * 7 + "deg";
    };
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);
  return null;
}
