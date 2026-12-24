"use client";
import { createContext, Fragment, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ME, PAGES, T, SONGS } from "@/lib/data";
import { Icon } from "./ui";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export default function Shell({ children }) {
  const path = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState("id");
  const md = useRef({ s: "stack", c: "stack" }); // mode tampilan sertifikat (c) & skill (s)

  /* ---------- Audio (tetap hidup saat pindah halaman) ---------- */
  const au = useRef(null);
  const [track, setTrack] = useState({ has: false, name: "", bsel: -1, mis: false });
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const a = new Audio();
    a.loop = true;
    au.current = a;
    const sync = () => setPaused(a.paused);
    const err = () => setTrack((t) => (t.bsel > -1 ? { ...t, has: false, mis: true } : t));
    a.addEventListener("play", sync);
    a.addEventListener("pause", sync);
    a.addEventListener("error", err);
    return () => {
      a.removeEventListener("play", sync);
      a.removeEventListener("pause", sync);
      a.removeEventListener("error", err);
      a.pause();
    };
  }, []);

  const play = () => au.current.play().catch(() => {});
  const toggle = () => (au.current.paused ? play() : au.current.pause());
  const pickSong = (i) => {
    if (track.bsel === i && track.has) return toggle();
    au.current.src = SONGS[i].src;
    setTrack({ has: true, name: SONGS[i].n, bsel: i, mis: false });
    play();
  };
  const pickFile = (f) => {
    au.current.src = URL.createObjectURL(f);
    setTrack({ has: true, name: f.name.replace(/\.[^.]+$/, ""), bsel: -1, mis: false });
    play();
  };

  useEffect(() => {
    try {
      const l = localStorage.getItem("lg");
      if (l && T[l]) setLang(l);
      const m = JSON.parse(localStorage.getItem("md") || "{}");
      if (m.s === "grid") md.current.s = "grid";
      if (m.c === "flow") md.current.c = "flow";
    } catch (e) {}
    /* link lama (#/biografi dst.) tetap jalan */
    const h = window.location.hash.slice(1);
    if (PAGES.some((p) => p[0] === h)) router.replace(h);
    setReady(true);
  }, [router]);

  const t = T[lang];
  useEffect(() => {
    if (!ready) return;
    const h = document.documentElement;
    h.lang = lang;
    h.dir = lang === "ar" ? "rtl" : "ltr";
    window.scrollTo(0, 0);
  }, [ready, lang, path]);

  const page = PAGES.find((x) => x[0] === path);
  const title = page ? t[page[1]] + " - " + ME.name : ME.name;

  const changeLang = (k) => {
    setLang(k);
    try { localStorage.setItem("lg", k); } catch (e) {}
  };

  const value = { lang, t, md, track, paused, toggle, pickSong, pickFile };

  return (
    <Ctx.Provider value={value}>
      <title>{title}</title>
      <header className="top g">
        <span className="lg">H</span>
        <b id="nm">{ME.name}</b>
        <div className="ln" role="group" aria-label="Language">
          {["id", "en", "ar"].map((k) => (
            <button key={k} type="button" aria-pressed={k === lang} onClick={() => changeLang(k)}>{k.toUpperCase()}</button>
          ))}
        </div>
      </header>
      <main id="app" tabIndex={-1}>
        {ready && <Fragment key={lang + path}>{children}</Fragment>}
      </main>
      <nav className="dock g" id="dock" aria-label="Menu">
        {PAGES.map(([href, key]) => (
          <Link key={href} href={href} aria-label={t[key]} aria-current={href === path ? "page" : undefined}>
            <Icon name={key} />
            <span>{t[key]}</span>
          </Link>
        ))}
      </nav>
    </Ctx.Provider>
  );
}
