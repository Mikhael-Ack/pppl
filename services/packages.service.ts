import { supabase } from '@/lib/supabase';
import { PaketItem } from '@/types/package.types';

export async function getActivePackages(): Promise<PaketItem[]> {
  try {
    const [{ data, error }, { data: activeJamaah }] = await Promise.all([
      supabase
        .from('paket')
        .select('*, keberangkatan(*)')
        .eq('status_aktif', true)
        .order('id_paket', { ascending: true }),
      supabase
        .from('jamaah')
        .select('id_keberangkatan')
        .eq('status_jamaah', 'aktif'),
    ]);

    if (error || !data) {
      console.warn('[PackagesService] Gagal memuat paket:', error?.message);
      return [];
    }

    if (data.length === 0) {
      return [];
    }

    const countByKeberangkatan: Record<number, number> = {};
    if (activeJamaah) {
      for (const j of activeJamaah) {
        if (j.id_keberangkatan) {
          countByKeberangkatan[j.id_keberangkatan] =
            (countByKeberangkatan[j.id_keberangkatan] || 0) + 1;
        }
      }
    }

    return (data as PaketItem[]).map((pkg) => {
      const keberangkatan = (pkg.keberangkatan || [])
        .map((k) => {
          const jumlah_terisi = countByKeberangkatan[k.id_keberangkatan] || 0;
          const sisa_kuota = Math.max(0, k.kuota - jumlah_terisi);
          return { ...k, jumlah_terisi, sisa_kuota };
        })
        .sort((a, b) => {
          if (a.status !== b.status) return a.status === 'buka' ? -1 : 1;
          if (a.tahun !== b.tahun) return a.tahun - b.tahun;
          return (a.bulan || 0) - (b.bulan || 0);
        });
      const openJadwal = keberangkatan.find((k) => k.status === 'buka') || keberangkatan[0];
      return {
        ...pkg,
        keberangkatan,
        quota_seat: openJadwal ? openJadwal.kuota : 0,
        remaining_seat: openJadwal ? openJadwal.sisa_kuota : 0,
      };
    });
  } catch (error) {
    console.error('[PackagesService] Unexpected connection error:', error);
    return [];
  }
}

export async function getPackageById(id: number): Promise<PaketItem | null> {
  try {
    const [{ data, error }, { data: activeJamaah }] = await Promise.all([
      supabase
        .from('paket')
        .select('*, keberangkatan(*)')
        .eq('id_paket', id)
        .single(),
      supabase
        .from('jamaah')
        .select('id_keberangkatan')
        .eq('status_jamaah', 'aktif'),
    ]);

    if (error || !data) {
      return null;
    }

    const countByKeberangkatan: Record<number, number> = {};
    if (activeJamaah) {
      for (const j of activeJamaah) {
        if (j.id_keberangkatan) {
          countByKeberangkatan[j.id_keberangkatan] =
            (countByKeberangkatan[j.id_keberangkatan] || 0) + 1;
        }
      }
    }

    const pkg = data as PaketItem;
    const keberangkatan = (pkg.keberangkatan || []).map((k) => {
      const jumlah_terisi = countByKeberangkatan[k.id_keberangkatan] || 0;
      const sisa_kuota = Math.max(0, k.kuota - jumlah_terisi);
      return { ...k, jumlah_terisi, sisa_kuota };
    });

    return {
      ...pkg,
      keberangkatan,
    };
  } catch {
    return null;
  }
}
