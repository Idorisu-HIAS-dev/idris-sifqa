"use client";
import { IC } from "@/lib/data";

export function Icon({ name }) {
  return <svg className="i" viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC[name] }} />;
}
export function Img({ src, alt }) {
  return <img src={src} alt={alt} onError={(e) => { e.currentTarget.style.display = "none"; }} />;
}
export const pad = (n) => (n < 10 ? "0" : "") + n;
