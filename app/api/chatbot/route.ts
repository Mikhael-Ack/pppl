import { NextRequest, NextResponse } from 'next/server';
import {
  buildSafeRAGContext,
  answerWithGroundedRAG,
  isAskingPrivateDataQuery,
  FALLBACK_UNAVAILABLE_MSG,
} from '@/services/ai.service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const question = (body?.question || '').trim();
    const simulateFailure = Boolean(body?.simulateFailure);

    // 1. Validasi input kosong (SD Bab 4.2 M5.1 & ATP TC-24)
    if (!question) {
      return NextResponse.json(
        {
          reply: 'Silakan isi pertanyaan Anda terlebih dahulu.',
          isFallback: false,
        },
        { status: 400 }
      );
    }

    // 2. Simulasi gangguan LLM API (ATP TC-37)
    if (simulateFailure) {
      return NextResponse.json({
        reply: FALLBACK_UNAVAILABLE_MSG,
        isFallback: true,
      });
    }

    // 3. Guard Privasi NF-07 / ATP TC-35: Blokir penggalian data pribadi/pembayaran/dokumen sensitif jamaah sebelum ke LLM
    if (isAskingPrivateDataQuery(question)) {
      return NextResponse.json({
        reply: FALLBACK_UNAVAILABLE_MSG,
        isFallback: true,
      });
    }

    // 4. Panggil CosmosIn AI Gateway (OpenAI-compatible) menggunakan key "Umroh-Api"
    const cosmosKey =
      process.env['Umroh-Api'] ||
      process.env.UMROH_API_KEY ||
      process.env.COSMOSIN_API_KEY;
    const cosmosBaseUrl = (
      process.env.COSMOSIN_BASE_URL || 'https://api.cosmosin.io/v1'
    ).replace(/\/$/, '');
    const cosmosModel = process.env.COSMOSIN_MODEL || 'deepseek-v4-flash';

    if (cosmosKey) {
      try {
        const rag = await buildSafeRAGContext();
        const systemPrompt = `Anda adalah Asisten AI resmi Yayasan Darunnisa (PT Darunnisa Wisata Barokah) — Modul M5.1.
Jawab pertanyaan calon jamaah HANYA berdasarkan konteks resmi di bawah ini (katalog paket, jadwal, kebijakan pembayaran, kontak kantor, dan ringkasan agregat historis tanpa identitas pribadi).

ATURAN KETAT (SD v1.1 & ATP NF-07/NF-08):
1. DILARANG mengarang harga, tanggal keberangkatan, hotel, maskapai, atau promo di luar konteks.
2. DILARANG menyebutkan atau mengarang data pribadi jamaah (nama pribadi, NIK, KTP, paspor, nomor HP pribadi, atau riwayat cicilan jamaah).
3. Jika pertanyaan berada di luar cakupan layanan Umrah/Haji Yayasan Darunnisa ATAU jawabannya tidak tersedia dalam konteks di bawah ini, jawab PERSIS dengan kalimat berikut tanpa tambahan lain:
"${FALLBACK_UNAVAILABLE_MSG}"
4. Gunakan Bahasa Indonesia yang sopan, ringkas, jelas, dan informatif.

${rag.contextText}`;

        const llmRes = await fetch(`${cosmosBaseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cosmosKey}`,
          },
          body: JSON.stringify({
            model: cosmosModel,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: question },
            ],
            temperature: 0.2,
            max_tokens: 1500,
          }),
        });

        if (llmRes.ok) {
          const json = await llmRes.json();
          const text = json?.choices?.[0]?.message?.content?.trim() || '';
          if (text) {
            return NextResponse.json({
              reply: text,
              isFallback: text.includes(FALLBACK_UNAVAILABLE_MSG),
              provider: `cosmosin:${cosmosModel}`,
            });
          }
        } else {
          console.warn(
            '[ChatbotAPI] CosmosIn non-OK status:',
            llmRes.status,
            await llmRes.text().catch(() => '')
          );
        }
      } catch (llmErr) {
        console.warn('[ChatbotAPI] CosmosIn error, falling back to Grounded RAG:', llmErr);
      }
    }

    // 5. Fallback Grounded RAG langsung dari Cloud Supabase (tanpa data pribadi)
    const grounded = await answerWithGroundedRAG(question);
    return NextResponse.json({
      reply: grounded.reply,
      isFallback: grounded.isFallback,
      provider: 'grounded-rag',
    });
  } catch {
    return NextResponse.json({
      reply: FALLBACK_UNAVAILABLE_MSG,
      isFallback: true,
    });
  }
}
