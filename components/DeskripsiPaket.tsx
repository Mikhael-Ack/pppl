import { Check } from 'lucide-react';

/**
 * Menampilkan deskripsi isian admin dengan rapi: baris "Fasilitas: a; b; c" atau
 * "Termasuk: a; b; c" menjadi daftar centang, baris lain menjadi paragraf.
 */
export default function DeskripsiPaket({ teks }: { teks: string }) {
  const baris = teks
    .split('\n')
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-3">
      {baris.map((isi, i) => {
        const daftar = /^(Fasilitas|Termasuk)\s*:\s*(.+)$/i.exec(isi);
        if (!daftar) {
          return (
            <p key={i} className="text-slate-700 leading-relaxed">
              {isi}
            </p>
          );
        }
        const butir = daftar[2]
          .split(';')
          .map((b) => b.trim().replace(/\.$/, ''))
          .filter(Boolean);
        return (
          <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <span className="block font-semibold text-slate-900">Sudah termasuk</span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {butir.map((b) => (
                <li key={b} className="flex items-start gap-2 text-slate-700 leading-relaxed">
                  <Check className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                  <span>{b.charAt(0).toUpperCase() + b.slice(1)}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
