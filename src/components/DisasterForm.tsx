"use client";

import { motion } from "framer-motion";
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
        <div className="gradient-border">
          <form onSubmit={onSubmit} className="glass rounded-2xl p-6 sm:p-8 space-y-6">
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
