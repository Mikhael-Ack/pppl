/** Guard privasi chatbot (NF-07 / TC-35) */
export const PRIVACY_REFUSAL_MSG =
  'Mohon maaf, saya tidak dapat memberikan data pribadi, dokumen (KTP/paspor), maupun rincian pembayaran jamaah demi menjaga kerahasiaan. Jika ini data Anda sendiri, silakan hubungi staf Yayasan Darunnisa secara langsung.';

const ORANG = '(?:jamaah|jemaah|pak|bapak|bu|ibu|mas|mbak|saudara|saudari|sdr)';
const PEMILIK = `(?:milik|punya|atas nama|${ORANG})`;

// Selalu ditolak: meminta nomor atau salinan identitas
const IDENTITAS = [
  /\bnik(?:nya)?\b/,
  /\b(?:nomor|no|data|foto|scan|salinan)\.?\s*(?:ktp|paspor|passport)/,
  new RegExp(`\\b(?:ktp|paspor|passport)(?:nya)?\\s+${PEMILIK}\\b`),
];

// Ditolak kecuali pengunjung hanya bertanya cara atau aturan
const DATA_ORANG_LAIN = [
  new RegExp(
    `\\b(?:sisa|riwayat|rincian|status|data|berapa|cek|lihat)\\b.{0,30}\\b(?:cicilan|pembayaran|tagihan|tunggakan)(?:nya)?\\b.{0,30}\\b${PEMILIK}\\b`
  ),
  new RegExp(`\\b(?:cicilan|tagihan|tunggakan)(?:nya)?\\s+${PEMILIK}\\b`),
  new RegExp(
    `\\b(?:nomor|no\\.?)\\s*(?:hp|telepon|telp|wa|whatsapp|rekening)\\s+${PEMILIK}\\b`
  ),
  new RegExp(`\\balamat(?:\\s+rumah)?\\s+${PEMILIK}\\b`),
  /\bsiapa(?:\s+saja)?\s+(?:nama\s+)?(?:para\s+)?(?:jamaah|jemaah)\b/,
  /\b(?:daftar\s+nama|nama[- ]nama|data(?:\s+pribadi)?)\s+(?:para\s+)?(?:jamaah|jemaah)\b/,
  /\bdata pribadi\b/,
];

export function isAskingPrivateDataQuery(pertanyaan: string): boolean {
  const teks = (pertanyaan || '').toLowerCase();
  if (IDENTITAS.some((pola) => pola.test(teks))) return true;
  if (/\b(?:cara|bagaimana|gimana|syarat|kebijakan|aturan)\b/.test(teks)) return false;
  return DATA_ORANG_LAIN.some((pola) => pola.test(teks));
}
