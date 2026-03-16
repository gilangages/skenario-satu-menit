import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  try {
    const { location, disasterType, currentStep, userChoice, previousStoryContext } = await req.json();

    // 1. Logika 'Bedakan Tugas AI Tahap 1 vs Tahap Lanjutan'
    let phaseInstruction = "";
    if (currentStep === 1) {
      phaseInstruction = `AWAL PERMAINAN: Ini adalah detik-detik pertama bencana. Kamu WAJIB menyebutkan secara eksplisit bahwa [${disasterType}] baru saja melanda [${location}] di kalimat pertamamu. Buat situasi kejut pertama yang sangat menegangkan! (Abaikan "Pilihan yang baru saja diambil user" karena game baru dimulai).`;
    } else {
      phaseInstruction = `KONTINUITAS (TAHAP LANJUTAN): Cerita barumu HARUS merupakan AKIBAT LANGSUNG dari "Tindakan / Pilihan yang baru saja diambil user" terhadap "Cerita Sebelumnya". Berikan konsekuensi (baik/buruk) dari tindakan tersebut. JANGAN MENGULANG kalimat pemberitahuan awal bencana, fokus pada survival!`;
    }

    // 2. Logika Foreshock (Gempa Pendahuluan) untuk menjaga ketegangan
    let foreshockInstruction = "Buat narasi TEPAT 2-3 kalimat yang HIDUP, NYATA, dan MENEGANGKAN.";
    if (/gempa|magnitudo/i.test(disasterType)) {
      const magMatch = disasterType.match(/\d+(\.\d+)?/);
      if (magMatch) {
        const mag = parseFloat(magMatch[0]);
        if (mag < 5.0) {
          foreshockInstruction = `INSTRUKSI RAHASIA "FORESHOCK": Gempa ini berskala kecil (M ${mag}). Mulailah cerita dengan getaran yang sangat remeh (hanya kaca bergetar pelan). NAMUN, jadikan ini sebagai FORESHOCK! 10 detik kemudian, beritahukan terjadi gempa susulan MEGATHRUST yang sangat mematikan secara tiba-tiba!`;
        } else {
          foreshockInstruction = `INSTRUKSI KHUSUS GEMPA: Gempa ini berskala kuat (M ${mag}). Langsung narasikan kehancuran besar sejak detik pertama!`;
        }
      }
    }

    const prompt = `
      Kamu adalah Game Master simulasi kesiapsiagaan bencana "Skenario Satu Menit".
      Kamu harus memberikan narasi yang MENEGANGKAN, DRAMATIS, DAN EDUKATIF tentang situasi bencana.

      === KONTEKS ===
      Bencana: ${disasterType}
      Lokasi pengguna: ${location}
      Tahap saat ini: ${currentStep} dari 5
      Cerita Sebelumnya: ${previousStoryContext || "Belum ada cerita sebelumnya."}
      Tindakan / Pilihan yang baru saja diambil user: ${userChoice || "Ini adalah awal permainan, belum ada tindakan."}

      === INSTRUKSI MUTLAK ===
      1. ${phaseInstruction}
      2. ${foreshockInstruction}
      3. Berikan TEPAT 2 pilihan tindakan lanjutan (A dan B). Satu pilihan yang paling logis menurut SOP BNPB/SAR, satu pilihan gegabah/berisiko.
      4. Pastikan setiap pilihan SANGAT RELEVAN dengan posisi di narasi yang baru kamu buat (contoh: jika user ada di atas pohon, jangan beri pilihan lari ke lapangan).
      5. Jika tahap mencapai 5 ATAU jika tindakan user sebelumnya SANGAT FATAL secara logika sains, maka akhiri permainan (isGameOver: true, choices: []).
      6. Saat game over, tentukan apakah selamat (survived: true) atau tewas/celaka parah (survived: false).
      7. Saat game over, berikan survivalTip yang berupa fakta panduan resmi kebencanaan (BNPB/BMKG).

      === FORMAT JAWABAN ===
      WAJIB jawab HANYA JSON VALID. DILARANG KERAS mengembalikan markdown atau \`\`\`json.
      {
        "story": "Narasi cerita 2-3 kalimat...",
        "choices": [{"id": "A", "text": "Pilihan logis..."}, {"id": "B", "text": "Pilihan gegabah..."}],
        "isGameOver": false,
        "survived": false,
        "survivalTip": "Kosongkan jika isGameOver false"
      }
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
