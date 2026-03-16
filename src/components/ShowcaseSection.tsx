"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState, useEffect } from "react";

export default function ShowcaseSection() {
  const [loopKey, setLoopKey] = useState(0);

  useEffect(() => {
    // Force remount every 8 seconds to loop the typewriter and choice animations perfectly
    const interval = setInterval(() => {
      setLoopKey((prev) => prev + 1);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-16 px-4 z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-danger/10 text-danger border border-danger/20 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Play className="w-3 h-3 fill-current" /> Auto-play Demo
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Skenario Cerdas. <span className="text-danger">Keputusan Kritis.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted text-sm sm:text-base max-w-2xl mx-auto"
          >
            Sistem kami menggunakan Gemini AI untuk mereplikasi stres dan
            kondisi darurat secara real-time. Setiap detik dan pilihan yang kamu buat
            akan menentukan peluang bertahan hidupmu.
          </motion.p>
        </div>

        {/* Demo Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto max-w-4xl rounded-xl border border-white/10 glass overflow-hidden shadow-[0_0_50px_rgba(255,45,85,0.1)]"
        >
          {/* OS Window Chrome */}
          <div className="h-10 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-danger/50" />
            <div className="w-3 h-3 rounded-full bg-warning/50" />
            <div className="w-3 h-3 rounded-full bg-success/50" />
          </div>

          <div className="p-4 sm:p-8 flex flex-col gap-6 relative h-[450px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a1a2e]" />

            {/* Simulated Chat - Remounts totally based on loopKey */}
            <motion.div
              key={loopKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-4 text-sm z-10"
            >
              {/* Context Block */}
              <div className="self-center bg-white/5 border border-white/10 text-muted px-4 py-2 rounded-full text-xs">
                Skenario: Gempa Bumi • DKI Jakarta
              </div>

              {/* AI Message */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="self-start max-w-[85%] bg-white/10 p-4 rounded-2xl rounded-tl-sm border border-white/5"
              >
                <div className="flex items-center gap-2 mb-2 text-danger font-bold">
                  <span>🚨</span> PERINGATAN DARURAT
                </div>
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.03 } },
                    hidden: {}
                  }}
                  className="text-white mb-4 leading-relaxed inline-block"
                >
                  {`Gempa bermagnitudo 6.8 baru saja mengguncang Jakarta. Kamu sedang berada di lantai 12 gedung perkantoran. Dinding mulai retak dan alarm kebakaran berbunyi. Apa yang kamu lakukan?`.split("").map((char, index) => (
                    <motion.span
                      key={index}
                      variants={{
                        visible: { opacity: 1 },
                        hidden: { opacity: 0 }
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 4.5 }}
                  className="space-y-2"
                >
                  <div className="w-full text-left p-3 rounded-xl border border-white/10 bg-black/40 text-foreground/80">
                    A. Lari menggunakan tangga darurat
                  </div>
                  <motion.div
                    animate={{ backgroundColor: ["rgba(0,0,0,0.4)", "rgba(255,45,85,0.2)", "rgba(0,0,0,0.4)"] }}
                    transition={{ delay: 6.5, duration: 0.5 }}
                    className="w-full text-left p-3 rounded-xl border relative overflow-hidden text-white shadow-[0_0_15px_rgba(255,45,85,0.3)] border-danger/50"
                  >
                    B. Berlindung di bawah meja kerja yang kokoh
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Fake cursor animation */}
              <motion.div
                initial={{ top: "100%", left: "50%" }}
                animate={{ top: "55%", left: "27%", scale: [1, 0.9, 1] }}
                transition={{ duration: 2, delay: 5.5, ease: "easeInOut" }}
                className="absolute z-50 pointer-events-none"
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                  <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 01.35-.15h6.42c.45 0 .67-.54.35-.85L6.35 2.85a.5.5 0 00-.85.35z" fill="white" stroke="black" strokeWidth="1.5" />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
