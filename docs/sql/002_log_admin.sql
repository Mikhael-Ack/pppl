-- Tempat penyimpanan bersama untuk catatan kegiatan admin.
-- Jalankan sekali di Supabase > SQL Editor. Aman diulang.
--
-- PERHATIAN: login admin saat ini diperiksa di browser, sehingga database tidak bisa
-- membedakan admin dari pengunjung. Isi tabel ini bisa dibaca dan ditambah oleh siapa pun
-- yang memakai kunci publik website. Yang diblokir hanya mengubah dan menghapus.

create table if not exists public.log_admin (
  id_log     bigint generated always as identity primary key,
  waktu      timestamptz not null default now(),
  id_admin   integer,
  username   text,
  nama_admin text,
  aksi       text not null,
  modul      text,
  detail     text
);

alter table public.log_admin enable row level security;

revoke all on public.log_admin from anon, authenticated;
grant select, insert on public.log_admin to anon, authenticated;

drop policy if exists log_admin_baca on public.log_admin;
create policy log_admin_baca on public.log_admin
  for select to anon, authenticated using (true);

drop policy if exists log_admin_tambah on public.log_admin;
create policy log_admin_tambah on public.log_admin
  for insert to anon, authenticated with check (true);

notify pgrst, 'reload schema';
