import { Fragment } from 'react';

/** **tebal** menjadi huruf tebal; tanda ** yang tidak berpasangan dibuang */
function tebal(teks: string) {
  return teks.split(/\*\*(.+?)\*\*/g).map((bagian, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold">
        {bagian}
      </strong>
    ) : (
      <Fragment key={i}>{bagian.replace(/\*\*/g, '')}</Fragment>
    )
  );
}

/** Menampilkan jawaban chatbot (markdown sederhana) tanpa menyisipkan HTML mentah */
export default function TeksChat({ teks }: { teks: string }) {
  return (
    <div className="space-y-1 break-words">
      {teks.split('\n').map((baris, i) => {
        const isi = baris.trim();
        if (!isi || /^-{3,}$/.test(isi)) return <div key={i} className="h-1" />;

        const butir = /^[-*•]\s+(.*)$/.exec(isi);
        if (butir) {
          return (
            <div key={i} className="flex gap-1.5 pl-1">
              <span aria-hidden="true">•</span>
              <span className="min-w-0">{tebal(butir[1])}</span>
            </div>
          );
        }

        const judul = /^#{1,6}\s+(.*)$/.exec(isi);
        return (
          <p key={i} className={judul ? 'font-bold' : undefined}>
            {tebal(judul ? judul[1] : isi)}
          </p>
        );
      })}
    </div>
  );
}
