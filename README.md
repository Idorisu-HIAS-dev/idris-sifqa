# Portfolio (Next.js)

## Jalankan
    npm install
    npm run dev        # http://localhost:3000   (butuh Node 20.9+)

Saat lokal, komentar disimpan di `.data/comments.json` (tanpa setup apa pun).

## Online (Vercel) + Supabase
1. Supabase > SQL Editor: jalankan `supabase/comments.sql`
2. Vercel > Settings > Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SECRET_KEY` (secret / service_role key; jangan diberi awalan NEXT_PUBLIC_)
3. Deploy

Sembunyikan komentar: Supabase > Table Editor > comments > `hidden` = true.

## Ubah isi
Semua teks, link, sertifikat, skill, dan lagu ada di `lib/data.js`.
Proyek (PROJECTS) dan skill (SK) ada di `lib/data.js`. Halaman Wallnut: `public/wallnut.html`.
