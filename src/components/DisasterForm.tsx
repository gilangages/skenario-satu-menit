"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Radio } from "lucide-react";
import { ScenarioPayload } from "@/types/scenario";

interface DisasterFormProps {
  payload: ScenarioPayload;
  setPayload: (p: ScenarioPayload) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const presetDisasters = [
  { icon: "🌍", label: "Gempa Bumi" },
  { icon: "🌊", label: "Banjir" },
  { icon: "🔥", label: "Kebakaran" },
  { icon: "🌊", label: "Tsunami" },
  { icon: "🏔️", label: "Tanah Longsor" },
  { icon: "🌪️", label: "Angin Puting Beliung" },
];

export default function DisasterForm({ payload, setPayload, onSubmit }: DisasterFormProps) {
  const [isLoadingBMKG, setIsLoadingBMKG] = useState(false);

  const handleUseLiveBMKG = async () => {
    setIsLoadingBMKG(true);
    try {
      const res = await fetch("https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json");
      const data = await res.json();
      const gempa = data?.Infogempa?.gempa;
      if (gempa) {
        setPayload({
          ...payload,
          location: gempa.Wilayah,
          disasterType: `Gempa Bumi Magnitudo ${gempa.Magnitude}`,
        });
      }
    } catch (error) {
      console.error("Gagal mengambil data BMKG:", error);
    } finally {
      setIsLoadingBMKG(false);
    }
  };

  return (
    <motion.section
      id="simulasi"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="relative px-4 py-16 sm:py-24"
    >
      <div className="max-w-xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <motion.h2
            className="font-[var(--font-heading)] text-2xl sm:text-3xl font-bold text-white mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Mulai Simulasi
          </motion.h2>
          <p className="text-muted text-sm sm:text-base">
            Tentukan lokasi dan jenis bencana, lalu AI akan membuat skenario untukmu.
          </p>
        </div>

        {/* Form Card */}
        <div className="gradient-border relative z-20">
          <form onSubmit={onSubmit} className="glass rounded-2xl p-6 sm:p-8 space-y-6">
            
            {/* Live Data BMKG Button */}
            <div className="bg-info/10 border border-info/30 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-info/90 text-center sm:text-left">
                <span className="font-bold flex items-center justify-center sm:justify-start gap-1.5 mb-1">
                  📡 Sinkronisasi Data Satelit BMKG
                </span>
                Tantang dirimu dengan skenario gempa sungguhan yang baru saja terjadi di Indonesia.
              </div>
              <button
                type="button"
                onClick={handleUseLiveBMKG}
                disabled={isLoadingBMKG}
                className="shrink-0 w-full sm:w-auto px-5 py-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-info to-blue-600 text-white font-bold text-xs sm:text-sm shadow-[0_4px_15px_rgba(56,189,248,0.4)] hover:shadow-[0_6px_25px_rgba(56,189,248,0.6)] hover:scale-[1.02] active:scale-95 border border-white/20 transition-all uppercase tracking-wider disabled:opacity-50 disabled:hover:scale-100"
              >
                <Radio className={`w-4 h-4 ${isLoadingBMKG ? "animate-ping" : "animate-pulse"}`} />
                {isLoadingBMKG ? "MENGAMBIL DATA..." : "GUNAKAN DATA BMKG"}
              </button>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-white">
                <span>📍</span> Dimana posisi kamu sekarang?
              </label>
              <input
                required
                type="text"
                value={payload.location}
                onChange={(e) => setPayload({ ...payload, location: e.target.value })}
                placeholder="Cth: Kamar Kost Lantai 2, Kantor, Mall..."
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-border text-white placeholder-white/50 focus:outline-none focus:border-danger/50 focus:ring-1 focus:ring-danger/30 transition-all text-sm sm:text-base"
              />
            </div>

            {/* Disaster Type */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-white">
                <span>⚠️</span> Bencana apa yang terjadi?
              </label>
              <input
                required
                type="text"
                value={payload.disasterType}
                onChange={(e) => setPayload({ ...payload, disasterType: e.target.value })}
                placeholder="Cth: Gempa Bumi Skala 7.0, Banjir Bandang..."
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-border text-white placeholder-white/50 focus:outline-none focus:border-warning/50 focus:ring-1 focus:ring-warning/30 transition-all text-sm sm:text-base"
              />
            </div>

            {/* Quick Select */}
            <div className="space-y-2">
              <p className="text-xs text-white/80 font-medium">Pilih cepat:</p>
              <div className="flex flex-wrap gap-2">
                {presetDisasters.map((d) => (
                  <motion.button
                    key={d.label}
                    type="button"
                    onClick={() => setPayload({ ...payload, disasterType: d.label })}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      payload.disasterType === d.label
                        ? "bg-danger/40 border-danger/60 text-white shadow-[0_0_10px_rgba(255,45,85,0.4)]"
                        : "bg-white/10 border-white/20 text-white/80 hover:text-white hover:border-white/40 hover:bg-white/20"
                    }`}
                  >
                    {d.icon} {d.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-danger to-warning text-white font-bold text-base sm:text-lg tracking-wide shadow-lg hover:shadow-danger/40 hover:brightness-110 transition-all duration-300 cursor-pointer"
            >
              🚨 Mulai Bertahan Hidup!
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
