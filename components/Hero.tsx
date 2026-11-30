import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Sparkles, Calculator } from 'lucide-react';

interface HeroProps {
  onOpenRegister?: () => void;
}

export default function Hero({}: HeroProps) {
  return (
    <section className="bg-gradient-to-b from-[#1E3AB0] via-[#1a339c] to-[#2443c4] text-white pt-10 pb-12 md:pt-16 md:pb-16 px-4 border-b border-[#3658de]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Kolom Kiri: Informasi Layanan & Aksi */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-amber-300 bg-[#2949cf] border border-[#3b5ee6] px-3.5 py-1 rounded-full uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span>Yayasan Darunnisa &bull; Musim 1448 H / 2026–2027</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance leading-[1.15] text-slate-100">
              Darunnisa Hajj &amp; Umrah Travel
            </h1>

            <p className="text-blue-100/90 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl text-pretty font-normal">
              Biro perjalanan Haji Khusus dan Umrah resmi Yayasan Darunnisa (PT Darunnisa Wisata Barokah) berdiri sejak 1991. Pilihan hotel nyaman di Makkah &amp; Madinah, penerbangan Garuda &amp; Saudia, serta bimbingan muthawif berpengalaman.
            </p>

            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="#jadwal"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-5 py-3 rounded-xl text-xs sm:text-sm transition-colors shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Lihat Jadwal Paket</span>
              </Link>

              <Link
                href="#kalkulator-biaya"
                className="inline-flex items-center gap-2 bg-[#2949cf] hover:bg-[#3256e0] text-blue-50 border border-[#4366eb] font-medium px-5 py-3 rounded-xl text-xs sm:text-sm transition-colors"
              >
                <Calculator className="w-4 h-4 text-amber-300" />
                <span>Simulasi Biaya</span>
              </Link>

              <Link
                href="#rekomendasi-ml"
                className="inline-flex items-center gap-2 bg-blue-950/70 hover:bg-[#2949cf] text-blue-100 border border-blue-800/70 font-medium px-4 py-3 rounded-xl text-xs sm:text-sm transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Pencocok AI</span>
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 border-t border-[#3658de] grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono tracking-tight text-amber-300 tabular-nums">
                  Sejak 1991
                </div>
                <div className="text-blue-100/80 text-[11px] mt-0.5">Pengalaman bimbingan ibadah</div>
              </div>

              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono tracking-tight text-amber-300 tabular-nums">
                  Direct Flight
                </div>
                <div className="text-blue-100/80 text-[11px] mt-0.5">Garuda Indonesia &amp; Saudia</div>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div className="text-xl sm:text-2xl font-bold font-mono tracking-tight text-amber-300 tabular-nums">
                  Resmi Kemenag
                </div>
                <div className="text-blue-100/80 text-[11px] mt-0.5">PPIU 9120204920726-0001 &bull; PIHK 12680004727420003</div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Foto Murni Dokumentasi Masjidil Haram */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#14287a]">
              <Image
                src="/images/masjidil-haram-night.jpg"
                alt="Dokumentasi Ibadah Haji & Umrah di Masjidil Haram Makkah"
                width={735}
                height={603}
                priority
                className="w-full h-auto object-cover block"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
