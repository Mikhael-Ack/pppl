import { ShieldCheck, Plane, Building2 } from 'lucide-react';
import { barisHotel } from '@/utils/formatters';
import { PaketItem } from '@/types/package.types';

/** Deretan maskapai & hotel diambil dari data paket aktif, bukan daftar tetap */
function susunDaftar(packages: PaketItem[]) {
  const maskapai = new Set<string>();
  const hotel = new Map<string, Set<string>>();

  for (const pkg of packages) {
    // "Garuda Indonesia / Saudia (direct flight)" -> dua maskapai
    for (const bagian of (pkg.maskapai || '').split('/')) {
      const nama = bagian.replace(/\([^)]*\)/g, '').trim();
      if (nama) maskapai.add(nama);
    }

    // "Makkah: X/setaraf (bintang 3) | Madinah: Y" -> nama hotel per kota
    for (const bagian of barisHotel(pkg.hotel).split('\n')) {
      const cocok = /^\s*(Makkah|Madinah)\s*:\s*(.+)$/i.exec(bagian);
      if (!cocok) continue;
      const nama = cocok[2]
        .replace(/\([^)]*\)/g, '')
        .replace(/\/\s*setaraf/i, '')
        .trim();
      if (!nama) continue;
      if (!hotel.has(nama)) hotel.set(nama, new Set());
      hotel.get(nama)!.add(cocok[1]);
    }
  }

  return [
    { name: 'Kemenag RI', type: 'Izin PPIU & PIHK Resmi', icon: ShieldCheck },
    ...Array.from(maskapai, (name) => ({ name, type: 'Maskapai pada paket', icon: Plane })),
    ...Array.from(hotel, ([name, kota]) => ({
      name,
      type: `Hotel ${Array.from(kota).join(' & ')}`,
      icon: Building2,
    })),
  ];
}

export default function PartnerMarquee({ packages }: { packages: PaketItem[] }) {
  const daftar = susunDaftar(packages);
  const marqueeItems = [...daftar, ...daftar];

  return (
    <section className="bg-[#081b36] text-blue-100 py-4 border-b border-[#2d4fd6] overflow-hidden relative w-full">
      {/* Gradient Mask Fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#081b36] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#081b36] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex overflow-hidden w-full">
        <div
          className="animate-marquee-left pause-on-hover flex items-center gap-4 cursor-pointer py-1"
          style={{ animationDuration: `${daftar.length * 4}s` }}
        >
          {marqueeItems.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 bg-[#102d57] hover:bg-[#2d4fd6] border border-[#3b5ee6] rounded-lg px-3.5 py-2 transition-colors shrink-0"
              >
                <div className="w-7 h-7 rounded bg-[#18437d] flex items-center justify-center text-amber-300 shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-100 whitespace-nowrap">{partner.name}</div>
                  <div className="text-[10px] text-blue-200/75 whitespace-nowrap">{partner.type}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
