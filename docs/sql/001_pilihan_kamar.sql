-- Kolom pilihan kamar untuk tiap paket (jalankan sekali di Supabase > SQL Editor).
-- Aman diulang, dan tidak mengubah data paket yang sudah ada.
alter table public.paket
  add column if not exists pilihan_kamar jsonb;

notify pgrst, 'reload schema';
