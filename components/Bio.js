"use client";
import { useEffect, useRef } from "react";
import { ME, BIO, BIOPIC, LOGOS } from "@/lib/data";
import { Img } from "./ui";
import { useApp } from "./Shell";

export default function Bio() {
  const { lang, t } = useApp();
  const ref = useRef(null);

  /* teks menyala saat berada di tengah layar (storytelling) */
  useEffect(() => {
    const b = ref.current, ps = b.querySelectorAll("p");
    let q = 0;
    const upd = () => {
      q = 0;
      const ch = b.clientHeight, mx = b.scrollHeight - ch, pr = mx > 0 ? b.scrollTop / mx : 0, fy = ch * (0.18 + 0.64 * pr);
      ps.forEach((p) => {
        const tp = p.offsetTop - b.scrollTop, bt = tp + p.offsetHeight;
        const d = fy >= tp && fy <= bt ? 0 : Math.min(Math.abs(fy - tp), Math.abs(fy - bt));
        const o = Math.max(0.3, 1 - d / (ch * 0.38));
        p.style.opacity = o.toFixed(2);
        p.style.filter = o > 0.97 ? "none" : "blur(" + ((1 - o) * 1.2).toFixed(2) + "px)";
        p.classList.toggle("on", o > 0.9);
      });
    };
    const rq = () => { if (!q) q = requestAnimationFrame(upd); };
    b.addEventListener("scroll", rq);
    window.addEventListener("resize", rq);
    upd();
    document.fonts?.ready.then(upd);
    return () => { b.removeEventListener("scroll", rq); window.removeEventListener("resize", rq); cancelAnimationFrame(q); };
  }, []);

  return (
    <div className="bw">
      <aside className="fr ph2" aria-label={ME.name}><Img src={BIOPIC} alt={ME.name} /></aside>
      <section className="pn g bio">
        <div className="bh"><h1>{t.bio}</h1></div>
        <div className="bb" id="bb" tabIndex={0} ref={ref}>{BIO[lang].map((p, i) => <p key={i}>{p}</p>)}</div>
      </section>
      <aside className="fr tlf" aria-label={t.tl}>
        <h3>{t.tl}</h3>
        <div className="lgs">
          {LOGOS.map((l) => (
            <div className="lo" key={l.n}>
              <div className="lb" style={{ "--c": l.c }}><b>{l.k}</b><Img src={l.f} alt={l.n} /></div>
              <span>{l.n}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
