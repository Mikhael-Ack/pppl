export function formatRupiah(value: number): string {
  return 'Rp ' + Number(value).toLocaleString('id-ID');
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function createWhatsAppLink(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/** Pecah tulisan hotel jadi satu baris per kota, termasuk data lama yang ditulis menyambung */
export function barisHotel(teks?: string | null): string {
  return (teks || '')
    .replace(/\s*\|\s*/g, '\n')
    .replace(/[ \t]+(?=(?:Makkah|Madinah|Transit)\s*:)/g, '\n')
    .trim();
}

/** "menunggu_berkas" -> "Menunggu berkas" */
export function labelStatus(nilai: string): string {
  const teks = nilai.replace(/_/g, ' ').replace('mofa', 'MOFA').replace('kemenag', 'Kemenag');
  return teks.charAt(0).toUpperCase() + teks.slice(1);
}
