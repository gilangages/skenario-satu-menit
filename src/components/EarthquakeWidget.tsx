"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BMKGEarthquake } from "@/types/bmkg";

export default function EarthquakeWidget() {
  const [quake, setQuake] = useState<BMKGEarthquake | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function fetchQuake() {
    try {
      setLoading(true);
      setError(false);
      const res = await fetch("/api/bmkg");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setQuake(data.data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchQuake();
    const interval = setInterval(fetchQuake, 5 * 60 * 1000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <motion.section
      id="gempa"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="px-4 py-16 sm:py-24"
    >
      <div className="max-w-2xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium text-safe mb-4 border border-safe/20"
          >
          <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safe opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-safe"></span>
            </span>
            Data Real-Time BMKG
          </motion.div>
          <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl font-bold text-white mb-3">
            Gempa Terkini
          </h2>
          <p className="text-white/80 text-sm">
            Data gempa bumi terbaru dari Badan Meteorologi, Klimatologi, dan Geofisika
          </p>
        </div>

        {/* Earthquake Card */}
        <div className="gradient-border">
          <div className="glass rounded-2xl p-6 sm:p-8">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <motion.div
                  className="w-8 h-8 border-2 border-danger/30 border-t-danger rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <p className="text-white/80 text-sm">Gagal memuat data gempa.</p>
                <button
                  onClick={fetchQuake}
                  className="mt-3 text-xs text-danger hover:underline cursor-pointer"
                >
                  Coba lagi
                </button>
              </div>
            ) : quake ? (
              <div className="space-y-5">
                {/* Magnitude & Location */}
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-16 h-16 rounded-xl bg-danger/10 border border-danger/20 flex items-center justify-center">
                    <span className="font-[var(--font-heading)] text-2xl font-black text-danger drop-shadow-md">
                      {quake.Magnitude}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                      {quake.Wilayah}
                    </h3>
                    <p className="text-xs text-white/70 mt-1">
                      {quake.Tanggal} • {quake.Jam}
                    </p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-3">
                    <p className="text-xs text-white/80 mb-1">Kedalaman</p>
                    <p className="text-sm font-semibold text-white">{quake.Kedalaman}</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3">
                    <p className="text-xs text-white/80 mb-1">Koordinat</p>
                    <p className="text-sm font-semibold text-white">{quake.Lintang}, {quake.Bujur}</p>
                  </div>
                </div>

                {/* Potensi */}
                {quake.Potensi && (
                  <div className="bg-alert/5 border border-alert/10 rounded-xl p-3">
                    <p className="text-xs text-alert font-medium mb-1">⚠️ Potensi</p>
                    <p className="text-sm text-foreground/80">{quake.Potensi}</p>
                  </div>
                )}

                {/* Dirasakan */}
                {quake.Dirasakan && (
                  <div className="bg-white/5 rounded-xl p-3">
                    <p className="text-xs text-white/80 mb-1">Dirasakan</p>
                    <p className="text-sm text-foreground/80">{quake.Dirasakan}</p>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>

        <p className="text-center text-xs text-white/60 mt-4">
          Sumber: data.bmkg.go.id • Auto-refresh setiap 5 menit
        </p>
      </div>
    </motion.section>
  );
}
