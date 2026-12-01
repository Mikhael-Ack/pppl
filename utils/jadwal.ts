import { PaketItem } from '@/types/package.types';

/** Paket masih bisa didaftar bila ada jadwal berstatus buka yang kursinya tersisa */
export function adaJadwalBuka(pkg?: PaketItem | null): boolean {
  return Boolean(
    pkg?.keberangkatan?.some((k) => k.status === 'buka' && (k.sisa_kuota ?? k.kuota) > 0)
  );
}
