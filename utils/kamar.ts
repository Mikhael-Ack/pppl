import { PilihanKamar } from '@/types/package.types';

export function formatHargaKamar(k: PilihanKamar): string {
  const angka = Number(k.harga).toLocaleString('id-ID');
  return k.mata_uang === 'USD' ? `USD ${angka}` : `Rp ${angka}`;
}

export function ringkasPilihanKamar(daftar?: PilihanKamar[] | null): string {
  return (daftar || []).map((k) => `${k.tipe} ${formatHargaKamar(k)}`).join(' | ');
}

/** Data lama menuliskan harga kamar di deskripsi; dipakai untuk mengisi form pertama kali */
export function bacaKamarDariDeskripsi(deskripsi?: string | null): PilihanKamar[] {
  const hasil: PilihanKamar[] = [];
  for (const m of (deskripsi || '').matchAll(/\b(Quad|Triple|Double)\s+(Rp|USD)\s*(\d[\d.]*)/gi)) {
    if (hasil.some((k) => k.tipe.toLowerCase() === m[1].toLowerCase())) continue;
    hasil.push({
      tipe: m[1],
      mata_uang: m[2].toUpperCase() === 'USD' ? 'USD' : 'IDR',
      harga: Number(m[3].replace(/\./g, '')),
    });
  }
  return hasil;
}

/** Baris "Pilihan Kamar: ..." dibuang setelah datanya tersimpan terstruktur, supaya tidak dobel */
export function hapusBarisPilihanKamar(deskripsi: string): string {
  return deskripsi.replace(/^Pilihan Kamar:[^\n]*(\n|$)/m, '').trim();
}

/** Harga utama paket = harga rupiah termurah. Null bila tidak ada pilihan berharga rupiah. */
export function hargaMulaiRupiah(daftar?: PilihanKamar[] | null): number | null {
  const rupiah = (daftar || [])
    .filter((k) => k.mata_uang === 'IDR' && Number(k.harga) > 0)
    .map((k) => Number(k.harga));
  return rupiah.length ? Math.min(...rupiah) : null;
}
