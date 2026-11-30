'use client';

import { useState } from 'react';
import Link from 'next/link';
import { formatRupiah } from '@/utils/formatters';

export default function MLPriceCalculator() {
  const [musimAddon, setMusimAddon] = useState<number>(0);
  const [baseHotelPrice, setBaseHotelPrice] = useState<number>(29000000);
  const [roomAddon, setRoomAddon] = useState<number>(0);
  const [flightAddon, setFlightAddon] = useState<number>(1500000);

  // Awal Musim (Okt–Nov), Hotel Bintang 4 (29.0jt), Quad (0), Direct (+1.5jt) = Rp 30.500.000
  // Pertengahan Musim (Jan–Feb), Hotel Bintang 4, Quad, Direct (+1.0jt) = Rp 31.500.000
  // Ramadhan / Peak Season (+7.5jt) = Rp 38.000.000
  const estimatedTotal = Math.round(baseHotelPrice + roomAddon + flightAddon + musimAddon);
  const saving12Months = Math.round(estimatedTotal / 12);

  const getSeasonDescription = () => {
    if (musimAddon >= 7500000) return 'Ramadhan / Peak Season (Tarif dasar Bintang 4 Quad Direct: Rp 38.000.000)';
    if (musimAddon >= 4000000) return 'Musim Libur Akhir Tahun / Desember';
    if (musimAddon >= 1000000) return 'Pertengahan Musim Jan–Feb (Tarif dasar Bintang 4 Quad Direct: Rp 31.500.000)';
    return 'Awal Musim Okt–Nov (Tarif dasar Bintang 4 Quad Direct: Rp 30.500.000)';
  };

  return (
    <section id="kalkulator-biaya" className="py-14 md:py-18 px-4 max-w-7xl mx-auto space-y-8">
      <div className="max-w-2xl space-y-1">
        <span className="text-xs font-semibold text-blue-800 uppercase tracking-wider block">
          Perencanaan Keuangan
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Simulasi Perkiraan Anggaran Musim
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Tarif paket dipengaruhi oleh fluktuasi musim di Tanah Suci. Hitung estimasi biaya wajar berdasarkan pilihan kamar dan hotel sebelum mendaftar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Variabel */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Pilihan Musim Keberangkatan</label>
              <select
                value={musimAddon}
                onChange={(e) => setMusimAddon(Number(e.target.value))}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-slate-50 focus:bg-white focus:outline-blue-800"
              >
                <option value={0}>Awal Musim (Okt - Nov)</option>
                <option value={1000000}>Pertengahan Musim (Jan - Feb)</option>
                <option value={4250000}>Libur Akhir Tahun (Desember)</option>
                <option value={7500000}>Ramadhan / Peak Season</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Kelas Hotel</label>
              <select
                value={baseHotelPrice}
                onChange={(e) => setBaseHotelPrice(Number(e.target.value))}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-slate-50 focus:bg-white focus:outline-blue-800"
              >
                <option value={26000000}>Bintang 3 (Ekonomis)</option>
                <option value={29000000}>Bintang 4 (Standar Nyaman)</option>
                <option value={36500000}>Bintang 5 (Pelataran Utama)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Kapasitas Sekamar</label>
              <select
                value={roomAddon}
                onChange={(e) => setRoomAddon(Number(e.target.value))}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-slate-50 focus:bg-white focus:outline-blue-800"
              >
                <option value={0}>Quad (Ber-4 sekamar)</option>
                <option value={2250000}>Triple (Ber-3 sekamar)</option>
                <option value={4500000}>Double (Ber-2 sekamar / Pasutri)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Jenis Penerbangan</label>
              <select
                value={flightAddon}
                onChange={(e) => setFlightAddon(Number(e.target.value))}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-slate-50 focus:bg-white focus:outline-blue-800"
              >
                <option value={1500000}>Direct (Garuda / Saudia)</option>
                <option value={0}>Transit (Qatar / Etihad / Royal Brunei)</option>
              </select>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 pt-1 leading-normal border-t border-slate-100">
            {getSeasonDescription()}
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-5 bg-[#1E3AB0] text-white rounded-xl p-6 flex flex-col justify-between space-y-5 border border-[#2d4fd6]">
          <div className="space-y-3">
            <span className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold block">
              Estimasi Total Per Orang
            </span>

            <div className="text-3xl sm:text-4xl font-bold font-mono text-amber-300 tracking-tight tabular-nums">
              {formatRupiah(estimatedTotal)}
            </div>

            <div className="bg-[#2949cf] rounded-lg p-3 text-xs border border-[#3b5ee6] space-y-1">
              <div className="flex justify-between items-center text-blue-100">
                <span>Rekomendasi Tabungan:</span>
                <strong className="text-white font-mono tabular-nums">{formatRupiah(saving12Months)}/bln</strong>
              </div>
              <div className="text-[10px] text-blue-200/75">
                Estimasi menabung berkala selama 12 bulan sebelum jadwal keberangkatan.
              </div>
            </div>
          </div>

          <Link
            href="#jadwal"
            className="w-full inline-block text-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold py-2.5 rounded-lg text-xs transition-colors"
          >
            Lihat Jadwal Terdekat
          </Link>
        </div>
      </div>
    </section>
  );
}
