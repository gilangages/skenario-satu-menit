"use client";

import { alertError } from "@/lib/alert";
import { generateScenario } from "@/lib/api/ScenarioApi";
import { AIStoryData, ScenarioPayload } from "@/types/scenario";
import { useState, FormEvent } from "react";

// ... (import tetap sama)

export default function Home() {
  const [currentStory, setCurrentStory] = useState<AIStoryData | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Tambah state loading
  const [payload, setPayload] = useState<ScenarioPayload>({
    location: "",
    disasterType: "",
    currentStep: 1,
  });

  // Fungsi untuk handle pilihan A atau B
  async function handleChoice(choiceText: string) {
    const nextPayload = {
      ...payload,
      currentStep: payload.currentStep + 1,
      userChoice: choiceText,
    };
    setPayload(nextPayload);

    // Tembak lagi ke AI untuk kelanjutan ceritanya
    setIsLoading(true);
    try {
      const response = await generateScenario(nextPayload);
      if (response.status === 200) {
        setCurrentStory(response.data.data);
      }
    } catch (error) {
      alertError("Gagal mengambil kelanjutan cerita");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await generateScenario(payload);
      if (response.status === 200) {
        setCurrentStory(response.data.data);
      } else {
        await alertError(response.data.message || "Gagal memproses skenario");
      }
    } catch (error: any) {
      await alertError("Koneksi bermasalah");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-neutral-200 text-neutral-900 flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-xl bg-white border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-8 rounded-none">
        {/* HEADER */}
        <header className="border-b-[4px] border-black pb-4 mb-8">
          <h1 className="text-5xl font-[900] uppercase tracking-tighter leading-none italic">
            Skenario <br />
            <span className="text-red-600">Satu Menit.</span>
          </h1>
          {currentStory && (
            <div className="mt-4 inline-block bg-black text-white px-3 py-1 font-bold text-sm uppercase">
              Tahap {payload.currentStep}
            </div>
          )}
        </header>

        {/* LOGIC TAMPILAN */}
        {isLoading ? (
          /* TAMPILAN LOADING */
          <div className="py-20 text-center">
            <h2 className="text-3xl font-black animate-bounce uppercase">AI Sedang Menyusun Takdirmu...</h2>
            <p className="font-bold text-neutral-500 mt-2">Sabar, maut tidak pernah terburu-buru.</p>
          </div>
        ) : !currentStory ? (
          /* TAMPILAN FORM (Awal Game) */
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label className="font-black uppercase italic text-sm tracking-widest leading-none">
                1. Dimana posisi kamu sekarang?
              </label>
              <input
                required
                type="text"
                value={payload.location}
                onChange={(e) => setPayload({ ...payload, location: e.target.value })}
                placeholder="Cth: Kamar Kost, Kantor, Mal..."
                className="border-[4px] border-black p-4 font-bold text-lg bg-yellow-50 focus:bg-yellow-100 focus:outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-black uppercase italic text-sm tracking-widest leading-none">
                2. Bencana apa yang terjadi?
              </label>
              <input
                required
                type="text"
                value={payload.disasterType}
                onChange={(e) => setPayload({ ...payload, disasterType: e.target.value })}
                placeholder="Cth: Gempa Bumi, Kebakaran, Banjir..."
                className="border-[4px] border-black p-4 font-bold text-lg bg-red-50 focus:bg-red-100 focus:outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white font-black uppercase text-2xl py-5 border-[4px] border-black hover:bg-neutral-800 shadow-[6px_6px_0px_0px_rgba(255,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
              Mulai Bertahan Hidup!
            </button>
          </form>
        ) : (
          /* TAMPILAN CERITA (Saat Bermain) */
          <div className="space-y-8 animate-in fade-in zoom-in duration-300">
            <div className="relative">
              {/* Balon Kata ala Komik */}
              <p className="text-2xl font-bold leading-tight border-l-8 border-black pl-4">"{currentStory.story}"</p>
            </div>

            {currentStory.isGameOver ? (
              /* KONDISI GAME OVER / FINISH */
              <div className="bg-red-600 text-white p-6 border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-3xl font-black uppercase mb-2 italic underline">Evaluasi Maut:</h3>
                <p className="font-bold text-lg leading-snug">{currentStory.survivalTip}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-6 w-full bg-white text-black font-black py-3 border-4 border-black uppercase hover:bg-neutral-200 transition-all">
                  Ulangi Takdir
                </button>
              </div>
            ) : (
              /* PILIHAN TINDAKAN */
              <div className="grid gap-4">
                <p className="font-black uppercase text-sm tracking-tighter">Apa yang kamu lakukan?</p>
                {currentStory.choices.map((choice) => (
                  <button
                    key={choice.id}
                    onClick={() => handleChoice(choice.text)}
                    className="group relative text-left w-full bg-yellow-300 border-[4px] border-black p-4 font-black text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-0 active:translate-y-0 active:shadow-none">
                    <span className="inline-block bg-black text-white px-2 mr-3">{choice.id}</span>
                    {choice.text}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <footer className="mt-8 pt-4 border-t-2 border-dashed border-black">
          <p className="text-xs font-bold text-neutral-500 uppercase">&copy; 2026 - IDCamp Challenge Small Apps</p>
        </footer>
      </div>

      {/* Dekorasi Background */}
      <div className="fixed top-10 left-10 -z-10 opacity-20 hidden md:block select-none">
        <span className="text-[10rem] font-black leading-none">?</span>
      </div>
      <div className="fixed bottom-10 right-10 -z-10 opacity-20 hidden md:block select-none">
        <span className="text-[10rem] font-black leading-none text-red-600">!</span>
      </div>
    </main>
  );
}
