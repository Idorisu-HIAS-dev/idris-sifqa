/* Penyimpanan komentar.
   - Ada SUPABASE_URL + SUPABASE_SECRET_KEY -> Supabase
   - Tidak ada (saat development)           -> file .data/comments.json */
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SECRET_KEY;
const FILE = path.join(process.cwd(), ".data", "comments.json");

async function supabase(query, init = {}) {
  const headers = { apikey: KEY, "Content-Type": "application/json", ...init.headers };
  if (KEY.startsWith("eyJ")) headers.Authorization = "Bearer " + KEY;
  const r = await fetch(URL_ + "/rest/v1/comments" + query, { ...init, headers, cache: "no-store" });
  if (!r.ok) throw new Error("Supabase " + r.status + " " + (await r.text()));
  return r.json();
}

async function readFile() {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")); }
  catch (e) { if (e.code === "ENOENT") return []; throw e; }
}

function checkConfig() {
  if (!(URL_ && KEY) && process.env.VERCEL) throw new Error("Supabase belum diatur");
}

export async function listComments() {
  checkConfig();
  if (URL_ && KEY) return supabase("?select=id,name,message,created_at&hidden=is.false&order=created_at.desc&limit=100");
  return (await readFile()).slice(0, 100);
}

export async function addComment(name, message) {
  checkConfig();
  if (URL_ && KEY) {
    const rows = await supabase("?select=id,name,message,created_at", {
      method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify({ name, message }),
    });
    return rows[0];
  }
  const row = { id: randomUUID(), name, message, created_at: new Date().toISOString() };
  const all = [row, ...(await readFile())];
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(all, null, 2));
  return row;
}
