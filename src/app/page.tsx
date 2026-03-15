"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { alertError } from "@/lib/alert";
import { generateScenario } from "@/lib/api/ScenarioApi";
import { AIStoryData, ScenarioPayload } from "@/types/scenario";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DisasterForm from "@/components/DisasterForm";
import StoryDisplay from "@/components/StoryDisplay";
import ChoiceButton from "@/components/ChoiceButton";
import GameOverPanel from "@/components/GameOverPanel";
import LoadingOverlay from "@/components/LoadingOverlay";
import EarthquakeWidget from "@/components/EarthquakeWidget";
import ParticleBackground from "@/components/ParticleBackground";
import Footer from "@/components/Footer";

export interface HistoryItem {
  id: string;
  date: string;
  disasterType: string;
  location: string;
  survived: boolean;
}

export default function Home() {
  const [currentStory, setCurrentStory] = useState<AIStoryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [payload, setPayload] = useState<ScenarioPayload>({
    location: "",
    disasterType: "",
    currentStep: 1,
  });

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem("skenarioSatuMenitHistory");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  function saveHistory(survived: boolean) {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }),
      disasterType: payload.disasterType,
      location: payload.location,
      survived,
    };
    const newHistory = [newItem, ...history].slice(0, 10); // Keep last 10
    setHistory(newHistory);
    localStorage.setItem("skenarioSatuMenitHistory", JSON.stringify(newHistory));
  }

  async function handleChoice(choiceText: string) {
    const nextPayload = {
      ...payload,
      currentStep: payload.currentStep + 1,
      userChoice: choiceText,
      previousStoryContext: currentStory?.story || "",
    };
    setPayload(nextPayload);

    setIsLoading(true);
    try {
      const response = await generateScenario(nextPayload);
      if (response.status === 200) {
        const data = response.data.data;
        setCurrentStory(data);
        if (data.isGameOver) {
          saveHistory(data.survived || false);
        }
      }
    } catch {
      alertError("Gagal mengambil kelanjutan cerita");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setIsPlaying(true);
    try {
      const response = await generateScenario(payload);
      if (response.status === 200) {
        const data = response.data.data;
        setCurrentStory(data);
        if (data.isGameOver) {
          saveHistory(data.survived || false);
        }
      } else {
        await alertError(response.data.message || "Gagal memproses skenario");
        setIsPlaying(false);
      }
    } catch {
      await alertError("Koneksi bermasalah. Pastikan internet kamu stabil.");
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  }

  function handleRestart() {
    setCurrentStory(null);
    setIsPlaying(false);
    setPayload({
      location: "",
      disasterType: "",
      currentStep: 1,
    });
  }

  function handleTimeUp() {
    setCurrentStory({
      story: "Waktu habis! Keterlambatan dalam mengambil keputusan saat bencana bisa berakibat fatal.",
      choices: [],
      isGameOver: true,
      survived: false,
      survivalTip: "Dalam situasi darurat, setiap detik sangat berharga. Selalu waspada dan latih respon cepat Anda."
    });
    saveHistory(false);
  }

  return (
    <>
      <ParticleBackground />
      <LoadingOverlay isVisible={isLoading} />

      <div className="relative z-10">
        <Navbar />

        <AnimatePresence mode="wait">
          {isPlaying && currentStory ? (
            /* ===== GAME MODE ===== */
            <motion.main
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12"
            >
              <div className="w-full max-w-xl">
                {/* Game Header */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8"
                >
                  <h2 className="font-[var(--font-heading)] text-xl sm:text-2xl font-bold text-white mb-1">
                    🚨 Simulasi Aktif
                  </h2>
                  <p className="text-sm text-muted">
                    {payload.disasterType} di {payload.location}
                  </p>
                </motion.div>

                <div className="space-y-6">
                  {currentStory.isGameOver ? (
                    <GameOverPanel
                      survived={currentStory.survived}
                      survivalTip={currentStory.survivalTip}
                      onRestart={handleRestart}
                    />
                  ) : (
                    <>
                      <StoryDisplay
                        key={payload.currentStep} // Forces timer reset per choice
                        story={currentStory.story}
                        currentStep={payload.currentStep}
                        imagePrompt={currentStory.imagePrompt}
                        onTimeUp={handleTimeUp}
                      />

                      {/* Choices */}
                      <div className="space-y-3">
                        <p className="text-xs font-medium text-muted font-[var(--font-heading)] uppercase tracking-wider">
                          Apa yang kamu lakukan?
                        </p>
                        {currentStory.choices.map((choice, i) => (
                          <ChoiceButton
                            key={choice.id}
                            id={choice.id}
                            text={choice.text}
                            onClick={() => handleChoice(choice.text)}
                            index={i}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.main>
          ) : (
            /* ===== LANDING MODE ===== */
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HeroSection />

              <DisasterForm
                payload={payload}
                setPayload={setPayload}
                onSubmit={handleSubmit}
              />

              {/* History Section */}
              {history.length > 0 && (
                <section className="max-w-4xl mx-auto px-4 py-8">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-xl">🏆</span>
                    <h2 className="font-[var(--font-heading)] text-xl font-bold text-white">
                      Riwayat Simulasi Kamu
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        className={`glass p-4 rounded-xl border-l-4 ${
                          item.survived ? "border-safe glow-safe" : "border-danger glow-danger"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                              item.survived
                                ? "bg-safe/20 text-safe"
                                : "bg-danger/20 text-danger"
                            }`}
                          >
                            {item.survived ? "SELAMAT" : "GAGAL"}
                          </span>
                          <span className="text-[10px] text-muted">{item.date}</span>
                        </div>
                        <h4 className="font-semibold text-white truncate text-sm">
                          {item.disasterType}
                        </h4>
                        <p className="text-xs text-muted truncate">📍 {item.location}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <EarthquakeWidget />

              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
