'use client';

import { Plus, Trash2 } from 'lucide-react';
import { PilihanKamar } from '@/types/package.types';

interface Props {
  value?: PilihanKamar[];
  onChange: (value: PilihanKamar[]) => void;
}

const INPUT =
  'border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white focus:outline-blue-800 min-w-0';

export default function PilihanKamarEditor({ value, onChange }: Props) {
  if (!value) {
    return (
      <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950">
        Pilihan kamar belum bisa diatur. Jalankan <code>docs/sql/001_pilihan_kamar.sql</code> di
        Supabase, lalu muat ulang halaman ini.
      </div>
    );
  }

  const ubah = (index: number, data: Partial<PilihanKamar>) =>
    onChange(value.map((k, i) => (i === index ? { ...k, ...data } : k)));

  const tipeBaru =
    ['Quad', 'Triple', 'Double'].find((t) => !value.some((k) => k.tipe === t)) || '';

  return (
    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-slate-900">Pilihan Kamar &amp; Harga</span>
        <button
          type="button"
          onClick={() => onChange([...value, { tipe: tipeBaru, mata_uang: 'IDR', harga: 0 }])}
          className="inline-flex items-center gap-1 bg-[#1E3AB0] text-amber-300 font-semibold px-2.5 py-1.5 rounded-lg text-[11px] cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          <span>Tambah Kamar</span>
        </button>
      </div>

      {value.length === 0 && (
        <p className="text-[11px] text-slate-500">Belum ada pilihan kamar.</p>
      )}

      {value.map((kamar, i) => (
        <div key={i} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <input
            type="text"
            required
            maxLength={30}
            value={kamar.tipe}
            onChange={(e) => ubah(i, { tipe: e.target.value })}
            placeholder="Tipe, mis. Quad"
            aria-label="Tipe kamar"
            className={`${INPUT} w-full sm:flex-1`}
          />
          <select
            value={kamar.mata_uang}
            onChange={(e) => ubah(i, { mata_uang: e.target.value as PilihanKamar['mata_uang'] })}
            aria-label="Mata uang"
            className={INPUT}
          >
            <option value="IDR">Rp</option>
            <option value="USD">USD</option>
          </select>
          <input
            type="number"
            required
            min={1}
            value={kamar.harga || ''}
            onChange={(e) => ubah(i, { harga: Number(e.target.value) })}
            placeholder="Harga"
            aria-label="Harga kamar"
            className={`${INPUT} flex-1 font-mono`}
          />
          <button
            type="button"
            onClick={() => onChange(value.filter((_, n) => n !== i))}
            aria-label="Hapus pilihan kamar"
            className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
