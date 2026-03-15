import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  try {
    const { location, disasterType, currentStep, userChoice, previousStoryContext } = await req.json();

    const prompt = `
      Kamu adalah Game Master simulasi kesiapsiagaan bencana "Skenario Satu Menit".
      Kamu harus memberikan narasi yang MENEGANGKAN, DRAMATIS, DAN EDUKATIF tentang situasi bencana.

      === KONTEKS ===
      Bencana: ${disasterType}
      Lokasi pengguna: ${location}
      Tahap saat ini: ${currentStep} dari 5
      Cerita Sebelumnya: ${previousStoryContext || "Belum ada cerita sebelumnya."}
      Pilihan user merespon cerita sebelumnya: ${userChoice || "Ini adalah awal permainan, belum ada pilihan."}

      === INSTRUKSI ===
      1. Lanjutkan cerita dari "Cerita Sebelumnya" berdasarkan "Pilihan user". Jika ini awal permainan, mulai bencana secara tiba-tiba.
      2. Buat narasi TEPAT 2-3 kalimat yang HIDUP dan MENEGANGKAN.
      3. Berikan TEPAT 2 pilihan tindakan lanjutan (A dan B). Satu pilihan harus lebih aman secara ilmiah/BNPB, satu lagi berisiko.
      4. Pastikan setiap pilihan REALISTIS dan berhubungan langsung dengan situasi di narasi yang baru kamu buat.
      5. Jika sudah Tahap 5 ATAU jika "Pilihan user" sebelumnya SANGAT FATAL, akhiri permainan (isGameOver: true).
      6. Saat game over, tentukan apakah pemain SELAMAT (survived: true) atau GAGAL (survived: false).
      7. Saat game over, berikan survivalTip yang EDUKATIF berdasarkan panduan resmi BNPB/BMKG.
      7. Buat "imagePrompt", yaitu deskripsi singkat dalam BAHASA INGGRIS (1 kalimat) gaya komik neon cyberpunk tentang adegan yang sedang terjadi untuk di-generate jadi gambar. Contoh: "comic style illustration of a flooded office building, cyberpunk neon lighting, tense atmosphere".

      === FORMAT JAWABAN ===
      WAJIB jawab HANYA JSON VALID tanpa markdown, tanpa \`\`\`json, tanpa penjelasan lain.
      {
        "story": "Narasi cerita 2-3 kalimat yang dramatis...",
        "imagePrompt": "Deskripsi gambar dalam bahasa inggris gaya cyberpunk comic...",
        "choices": [{"id": "A", "text": "Pilihan A..."}, {"id": "B", "text": "Pilihan B..."}],
        "isGameOver": false,
        "survived": false,
        "survivalTip": "Kosongkan jika isGameOver false. Jika true, berikan tips keselamatan berdasarkan panduan resmi."
      }

      Jika isGameOver true, choices harus berupa array kosong [].
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    if (!response.text) {
      return NextResponse.json(
        { message: "AI gagal menghasilkan skenario.", success: false },
        { status: 400 }
      );
    }

    // Ekstrak JSON dengan Regex yang lebih kuat
    let cleanJsonString = response.text;
    const jsonMatch = cleanJsonString.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      cleanJsonString = jsonMatch[1];
    } else {
      // Fallback jika tidak ada markdown block
      cleanJsonString = cleanJsonString.replace(/```json/gi, "").replace(/```/g, "").trim();
    }
    const scenarioData = JSON.parse(cleanJsonString);

    return NextResponse.json({ data: scenarioData, success: true }, { status: 200 });
  } catch (error: any) {
    console.error("=== ERROR API ===", error);

    let userMessage = "Error generating scenario.";
    if (error.message?.includes("429") || error.message?.includes("RESOURCE_EXHAUSTED")) {
      userMessage = "Limit API Gemini AI telah habis (Quota Exceeded). Silakan coba beberapa saat lagi atau perbarui API Key.";
    }

    return NextResponse.json(
      { message: userMessage, error_detail: error.message, success: false },
      { status: 500 }
    );
  }
}
