"use client";
import { ME } from "@/lib/data";
import { Icon } from "./ui";
import { useApp } from "./Shell";
import Comments from "./Comments";

export default function Contact() {
  const { t } = useApp();
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget.elements;
    window.location.href = "mailto:" + ME.email + "?subject=" + encodeURIComponent("Hello from your portfolio") +
      "&body=" + encodeURIComponent(f.m.value + "\n\n- " + f.n.value + " (" + f.e.value + ")");
  };
  return (
    <>
      <section className="pn g">
        <h1>{t.c2}</h1>
        <a className="em" href={"mailto:" + ME.email}>{ME.email}</a>
        <div className="lk">
          {[["WhatsApp", ME.wa], ["LinkedIn", ME.li], ["Instagram", ME.ig], ["Behance", ME.be]].map(([n, u]) => (
            <a key={n} href={u} target="_blank" rel="noopener">{n}<Icon name="r" /></a>
          ))}
        </div>
        <form id="f" onSubmit={submit}>
          <div><label className="f" htmlFor="n">{t.nm}</label><input id="n" required /></div>
          <div><label className="f" htmlFor="e">{t.em}</label><input id="e" type="email" required /></div>
          <div><label className="f" htmlFor="m">{t.ms}</label><textarea id="m" rows={4} required /></div>
          <button className="send">{t.sd}</button>
        </form>
      </section>
      <Comments />
    </>
  );
}
