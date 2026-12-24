-- Jalankan sekali di Supabase > SQL Editor
create table public.comments (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 60),
  message    text not null check (char_length(message) between 1 and 500),
  hidden     boolean not null default false,  -- set true untuk menyembunyikan komentar
  created_at timestamptz not null default now()
);
-- RLS aktif tanpa policy: hanya server (secret key) yang bisa baca/tulis
alter table public.comments enable row level security;
