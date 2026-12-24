"use client";
import { useEffect, useRef, useState } from "react";
import { CERTS, SK, PROJECTS } from "@/lib/data";
import { Icon, Img, pad } from "./ui";
import { useApp } from "./Shell";
import s from "./Projects.module.css";

function Arrow({ link, label, off }) {
  if (link) return <a className="ar" href={link} target="_blank" rel="noopener" aria-label={label}><Icon name="ne" /></a>;
  return off ? <span className="ar off" aria-hidden="true"><Icon name="ne" /></span> : null;
}

function Card({ kind, x, i, flow }) {
  const { lang, t } = useApp();
  const cert = kind === "c" || flow;
  const [title, desc] = cert ? [x.t, x.by + " / " + x.y] : x[lang];
  return (
    <article className={flow ? "cd fc" : "cd"} data-i={flow ? i : undefined}>
      {cert ? <div className="im">{x.image ? <Img src={x.image} alt={x.t} /> : t.cert + " " + (i + 1)}</div>
            : <div className="ic"><Icon name={x.i} /></div>}
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="fb2"><span className="no">{pad(i + 1)}</span><Arrow link={x.link} label={title} off={flow} /></div>
    </article>
  );
}

function Gallery() {
  const { lang, t } = useApp();
  const rows = [];
  for (let i = 0; i < SK.length; i += 2) rows.push(SK.slice(i, i + 2));
  return (
    <div className="gal" id="gal">
      {rows.map((r, ri) => (
        <div className="gr3" key={ri}>
          {r.map((x, j) => {
            const [title, desc] = x[lang];
            return (
              <article className="gc" tabIndex={0} key={j}>
                <div className="gt">
                  <span className="gn">{pad(ri * 2 + j + 1)}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <div className="gb"><span>{t.rm}</span><Arrow link={x.link} label={t.rm + ": " + title} off /></div>
                </div>
                <div className="gi">{x.image ? <Img src={x.image} alt={title} /> : <Icon name={x.i} />}</div>
              </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/* Tumpukan (stack) & karusel (flow): posisi kartu diatur langsung di DOM, sama seperti versi asli */
function Deck({ mode, kind }) {
  const { t } = useApp();
  const root = useRef(null);
  const data = kind === "c" ? CERTS : SK;

  useEffect(() => {
    const el = root.current;
    const fl = mode === "flow";
    const st = el.querySelector(fl ? ".flw" : ".stk");
    const cs = st.querySelectorAll(".cd"), N = cs.length;
    const cn = el.querySelector("#cn"), pv = el.querySelector("#pv"), nx = el.querySelector("#nx");
    const rtl = () => document.documentElement.dir === "rtl";
    let cur = 0, x0 = 0;

    function stackPos() {
      cs.forEach((c, i) => {
        const p = i - cur, s = c.style;
        if (p < 0) { s.transform = "translateX(-70%) rotateY(-80deg) rotate(-6deg)"; s.opacity = 0; s.pointerEvents = "none"; s.zIndex = 1; }
        else if (p < 4) { s.transform = "translateY(" + p * 16 + "px) scale(" + (1 - p * 0.05) + ") rotate(" + (p ? (p % 2 ? 1 : -1) * p * 2.5 : 0) + "deg)"; s.opacity = 1; s.pointerEvents = p ? "none" : "auto"; s.zIndex = 20 - p; }
        else { s.transform = "translateY(64px) scale(.8)"; s.opacity = 0; s.zIndex = 1; }
      });
      cn.textContent = pad(cur + 1) + " / " + pad(N);
      pv.disabled = cur === 0;
    }
    function flowPos() {
      const lim = window.innerWidth < 900 ? 1 : 2, rt = rtl() ? -1 : 1;
      cs.forEach((c, i) => {
        const p = i - cur, a = Math.abs(p), sg = p < 0 ? -1 : 1, s = c.style, w = c.offsetWidth;
        if (a > lim) { s.opacity = 0; s.pointerEvents = "none"; s.zIndex = 1; s.transform = "translateX(calc(-50% + " + sg * rt * w * 0.9 + "px)) scale(.7)"; }
        else {
          const x = a ? sg * rt * w * (a === 1 ? 0.78 : 1.38) : 0;
          s.transform = "translateX(calc(-50% + " + x + "px)) translateY(" + a * 16 + "px) scale(" + (1 - a * 0.1) + ") rotateY(" + -p * rt * 5 + "deg)";
          s.opacity = 1 - a * 0.1; s.zIndex = 20 - a; s.pointerEvents = "auto"; s.filter = a ? "brightness(" + (1 - a * 0.14) + ")" : "none";
        }
        c.classList.toggle("act", p === 0);
      });
      cn.textContent = pad(cur + 1) + " / " + pad(N);
      pv.disabled = cur === 0;
      nx.disabled = cur === N - 1;
    }
    const pos = fl ? flowPos : stackPos;
    const step = (d) => {
      cur = fl ? Math.max(0, Math.min(N - 1, cur + d)) : d > 0 ? (cur + 1) % N : Math.max(0, cur - 1);
      pos();
    };

    nx.onclick = () => step(1);
    pv.onclick = () => step(-1);
    st.onpointerdown = (e) => { x0 = e.clientX; };
    st.onpointerup = (e) => {
      const dx = e.clientX - x0, onLink = e.target.closest("a"), c = e.target.closest(".cd");
      if (!fl && onLink) return;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      else if (!fl) { if (c) step(1); }
      else if (c && !onLink) { const i = +c.dataset.i; if (i !== cur) { cur = i; flowPos(); } }
    };
    const key = (e) => {
      if (e.key === "ArrowRight") step(rtl() ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl() ? 1 : -1);
    };
    const resize = () => fl && flowPos();
    document.addEventListener("keydown", key);
    window.addEventListener("resize", resize);
    pos();
    return () => { document.removeEventListener("keydown", key); window.removeEventListener("resize", resize); };
  }, [mode]);

  return (
    <div ref={root} style={{ display: "contents" }}>
      <div className={mode === "flow" ? "flw" : "stk"} id={mode === "flow" ? "flw" : "stk"}>
        {data.map((x, i) => <Card key={i} kind={kind} x={x} i={i} flow={mode === "flow"} />)}
      </div>
      <div className="sc">
        <button id="pv" type="button" aria-label={t.pv}><Icon name="l" /></button>
        <span id="cn" aria-live="polite" />
        <button id="nx" type="button" aria-label={t.nx}><Icon name="r" /></button>
      </div>
    </div>
  );
}

function Projects() {
  const { lang, t } = useApp();
  return (
    <section className={s.wrap}>
      <h2 className={s.head}>{t.pj}</h2>
      {PROJECTS.map((x) => {
        const [title, desc] = x[lang];
        return (
          <article className={"gc " + s.card} key={x.link}>
            <div className="gt">
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="gb"><span>{t.rm}</span><Arrow link={x.link} label={t.rm + ": " + title} /></div>
            </div>
            <div className={"gi " + s.pic}><Img src={x.image} alt={title} /></div>
          </article>
        );
      })}
    </section>
  );
}

export default function CardsPage({ kind }) {
  const { t, md } = useApp();
  const c = kind === "c", alt = c ? "flow" : "grid";
  const [mode, setMode] = useState(md.current[kind]);
  const change = (m) => {
    md.current[kind] = m;
    try { localStorage.setItem("md", JSON.stringify(md.current)); } catch (e) {}
    setMode(m);
    window.scrollTo(0, 0);
  };
  return (
    <div className={"pg" + (mode === "grid" ? " wide" : "")}>
      <h1>{c ? t.c1 : t.s1}</h1>
      <p className="sb">{c ? t.c1s : t.s1s}</p>
      <div className="mo g" role="group">
        <button type="button" aria-pressed={mode === "stack"} onClick={() => change("stack")}>{t.mdS}</button>
        <button type="button" aria-pressed={mode === alt} onClick={() => change(alt)}>{c ? t.mdF : t.mdG}</button>
      </div>
      {mode === "grid" ? <Gallery /> : <Deck key={mode} mode={mode} kind={kind} />}
      {!c && <Projects />}
    </div>
  );
}
