"use client";
import { useEffect, useState } from "react";
import { useApp } from "./Shell";
import s from "./Comments.module.css";

const TX = {
  id: { h: "Komentar", nm: "Nama", ms: "Komentar", sd: "Kirim komentar", wait: "Mengirim...", load: "Memuat komentar...", empty: "Belum ada komentar. Jadilah yang pertama.", err: "Komentar belum bisa dimuat.", fail: "Gagal mengirim. Coba lagi sebentar.", note: "Nama dan komentarmu tampil untuk semua pengunjung.", loc: "id-ID" },
  en: { h: "Comments", nm: "Name", ms: "Comment", sd: "Post comment", wait: "Posting...", load: "Loading comments...", empty: "No comments yet. Be the first.", err: "Comments could not be loaded.", fail: "Could not post. Please try again shortly.", note: "Your name and comment are visible to all visitors.", loc: "en-US" },
  ar: { h: "التعليقات", nm: "الاسم", ms: "التعليق", sd: "إرسال التعليق", wait: "جارٍ الإرسال...", load: "جارٍ تحميل التعليقات...", empty: "لا توجد تعليقات بعد. كن أول من يعلّق.", err: "تعذّر تحميل التعليقات.", fail: "تعذّر الإرسال. حاول مرة أخرى.", note: "سيظهر اسمك وتعليقك لجميع الزوار.", loc: "ar-u-nu-latn" },
};

export default function Comments() {
  const { lang } = useApp();
  const x = TX[lang];
  const [list, setList] = useState(null);
  const [loadErr, setLoadErr] = useState(false);
  const [sendErr, setSendErr] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fresh, setFresh] = useState(null);

  useEffect(() => {
    fetch("/api/comments", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setList)
      .catch(() => setLoadErr(true));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget, f = form.elements;
    setBusy(true);
    setSendErr(false);
    try {
      const r = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.cname.value, message: f.cmsg.value, website: f.website.value }),
      });
      if (!r.ok) throw new Error();
      const c = await r.json();
      if (c.id) setFresh(c.id);
      if (c.id) setList((l) => [c, ...(l || [])]);
      form.reset();
    } catch {
      setSendErr(true);
    }
    setBusy(false);
  };

  return (
    <section className={"pn g " + s.wrap}>
      <h1>{x.h}</h1>
      <form onSubmit={submit} className={s.form}>
        <div><label className="f" htmlFor="cname">{x.nm}</label><input id="cname" maxLength={60} required /></div>
        <div><label className="f" htmlFor="cmsg">{x.ms}</label><textarea id="cmsg" rows={3} maxLength={500} required /></div>
        <input name="website" className={s.hp} tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <small className={s.note}>{x.note}</small>
        <button className="send" disabled={busy}>{busy ? x.wait : x.sd}</button>
        {sendErr && <p role="alert">{x.fail}</p>}
      </form>
      {loadErr ? <p className={s.state}>{x.err}</p>
        : list === null ? <p className={s.state}>{x.load}</p>
        : list.length === 0 ? <p className={s.state}>{x.empty}</p>
        : (
          <ul className={s.list}>
            {list.map((c) => (
              <li key={c.id} className={c.id === fresh ? s.item + " " + s.fresh : s.item}>
                <div className={s.head}>
                  <b dir="auto">{c.name}</b>
                  <time dateTime={c.created_at}>{new Date(c.created_at).toLocaleDateString(x.loc, { day: "numeric", month: "short", year: "numeric" })}</time>
                </div>
                <p dir="auto">{c.message}</p>
              </li>
            ))}
          </ul>
        )}
    </section>
  );
}
