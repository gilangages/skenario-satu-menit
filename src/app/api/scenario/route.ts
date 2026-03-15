import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

// Menggunakan cara persis seperti kodemu yang sukses
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  try {
    // 1. Tangkap input dari frontend (Thunder Client)
    const { location, disasterType, currentStep, userChoice } = await req.json();

    // 2. Susun prompt khusus SkenarioSatuMenit
    const prompt = `
      Kamu adalah Game Master simulasi kesiapsiagaan bencana.
      Bencana: ${disasterType}. Lokasi: ${location}. Tahap: ${currentStep}. Pilihan user sebelumnya: ${userChoice || "Awal permainan"}.

      Berikan cerita menegangkan 1 paragraf dan 2 pilihan tindakan (A dan B) untuk bertahan hidup.
      WAJIB BALAS HANYA DENGAN BENTUK JSON VALID, TANPA MARKDOWN \`\`\`json.
      Struktur JSON yang wajib diikuti:
      {
        "story": "Teks cerita...",
        "choices": [{"id": "A", "text": "Pilihan A"}, {"id": "B", "text": "Pilihan B"}],
        "isGameOver": false,
        "survivalTip": "Isi evaluasi jika isGameOver true, kosong jika false"
      }
    Jika sudah mencapai Tahap 5 atau jika user melakukan tindakan yang sangat fatal/sangat benar,
  akhiri simulasi dengan menset isGameOver menjadi true dan berikan survivalTip yang edukatif.
`;

    // 3. Panggil AI menggunakan model yang terbukti sukses di akunmu
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    // 4. Handle jika AI gagal membalas (Sesuai kode FreeCodeCamp)
    if (!response.text) {
      return NextResponse.json(
        { message: "Encountered an error generating the scenario.", success: false },
        { status: 400 },
      );
    }

    // 5. Bersihkan balasan AI dan ubah jadi JSON Object
    const cleanJsonString = response.text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();
    const scenarioData = JSON.parse(cleanJsonString);

    // 6. Kembalikan respons sukses ke pengguna
    return NextResponse.json({ data: scenarioData, success: true }, { status: 200 });
  } catch (error: any) {
    console.error("=== ERROR API ===", error);
    return NextResponse.json(
      { message: "Error generating scenario.", error_detail: error.message, success: false },
      { status: 500 },
    );
  }
}
