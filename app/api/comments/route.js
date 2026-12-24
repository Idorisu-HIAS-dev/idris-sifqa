import { addComment, listComments } from "@/lib/comments";

export const dynamic = "force-dynamic";
const last = new Map(); // anti-spam sederhana: 1 komentar per 20 detik per IP

export async function GET() {
  try {
    return Response.json(await listComments());
  } catch (e) {
    console.error(e);
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (body?.website) return Response.json({}); // honeypot untuk bot
  const name = String(body?.name ?? "").trim();
  const message = String(body?.message ?? "").trim();
  if (!name || !message || name.length > 60 || message.length > 500)
    return Response.json({ error: "invalid" }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  if (Date.now() - (last.get(ip) || 0) < 20000) return Response.json({ error: "slow down" }, { status: 429 });

  try {
    const row = await addComment(name, message);
    last.set(ip, Date.now());
    return Response.json(row, { status: 201 });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
