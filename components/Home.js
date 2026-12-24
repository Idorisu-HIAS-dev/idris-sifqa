"use client";
import { useEffect, useState } from "react";
import { ME, CUT, PICS, QUOTE, SONGS } from "@/lib/data";
import { Icon, Img, pad } from "./ui";
import { useApp } from "./Shell";

function Clock({ loc }) {
  const [d, setD] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setD(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const sd = d.getSeconds();
  return (
    <div>
      <div className="ck" id="ck">{pad(d.getHours())}<i className="co">:</i>{pad(d.getMinutes())}</div>
      <div className="hl"><i id="sg" style={{ transition: sd === 0 ? "none" : "width 1s linear", width: ((sd + 1) / 60) * 100 + "%" }} /></div>
      <div className="dt" id="dt">{d.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" })}</div>
    </div>
  );
}

export default function Home() {
  const { lang, t, track, paused, toggle, pickSong, pickFile } = useApp();
  const d = new Date(), y = d.getFullYear(), m = d.getMonth();
  const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const q = QUOTE[lang] || QUOTE.id;
  const social = [["wa", ME.wa, "WhatsApp"], ["li", ME.li, "LinkedIn"], ["ig", ME.ig, "Instagram"], ["be", ME.be, "Behance"], ["tt", ME.tiktok, "TikTok"], ["fb", ME.fb, "Facebook"], ["lk", ME.lynk, "Lynk.id"]].filter((s) => s[1]);

  return (
    <section className="hm g" aria-label={t.home}>
      <div className="soc">
        {social.map(([icon, url, label]) => (
          <a key={icon} href={url} target="_blank" rel="noopener" aria-label={label}><Icon name={icon} /></a>
        ))}
      </div>
      <div className="lf">
        <Clock loc={t.loc} />
        <div className="cal">
          <h3>{d.toLocaleDateString(t.loc, { month: "long" })}</h3>
          <div className="cg">
            {Array.from({ length: 7 }, (_, w) => <b key={"w" + w}>{new Date(2023, 0, 1 + w).toLocaleDateString(t.loc, { weekday: "narrow" })}</b>)}
            {Array.from({ length: first }, (_, i) => <span key={"e" + i} />)}
            {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === d.getDate() ? "td" : undefined}>{i + 1}</span>)}
          </div>
        </div>
        <figure className="qt"><blockquote>{q.t}</blockquote><figcaption>{q.by}</figcaption></figure>
      </div>
      <div className="ph"><Img src={CUT} alt={ME.name} /></div>
      <div className="rt">
        <h2>{t.hi}</h2>
        <p className="role">{t.role}</p>
        <div className="gr">{PICS.map((p, i) => <div key={p}><Img src={p} alt={"Foto " + (i + 1)} /></div>)}</div>
        <div className="mu">
          <div className="cv"><Icon name="note" /></div>
          <div className="tx">
            <strong id="mti">{track.has ? track.name : track.mis ? t.miss : t.none}</strong>
            <small>{t.pick}</small>
          </div>
          <button id="pp" type="button" aria-label="Play / Pause" onClick={() => (track.has ? toggle() : document.getElementById("fm").click())}>
            <Icon name={paused ? "play" : "pause"} />
          </button>
          <label htmlFor="fm" aria-label={t.pick} tabIndex={0}><Icon name="up" /></label>
          <input id="fm" type="file" accept="audio/*" hidden onChange={(e) => e.target.files[0] && pickFile(e.target.files[0])} />
          <div className="bs" role="group" aria-label="Backsound">
            {SONGS.map((s, i) => (
              <button key={s.src} type="button" aria-pressed={i === track.bsel && track.has} onClick={() => pickSong(i)}>{s.n}</button>
            ))}
          </div>
        </div>
        {ME.cv && <a className="cvb" href={ME.cv} download><Icon name="dl" />{t.cv}</a>}
      </div>
    </section>
  );
}
