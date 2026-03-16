"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

export default function HeroSection() {
  const disasters = ["🌊", "🔥", "🌋", "💨", "⛈️", "🏔️"];

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 pt-20 pb-10 overflow-hidden">
      {/* Floating disaster icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {disasters.map((icon, i) => (
          <motion.span
            key={i}
            className="absolute text-3xl sm:text-5xl opacity-10 select-none"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            {icon}
          </motion.span>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-warning mb-8 border border-warning/20"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-warning opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-warning"></span>
          </span>
          Berbasis AI — Gemini
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-[var(--font-heading)] text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-6"
        >
          <span className="text-white">Skenario</span>
          <br />
          <span className="bg-gradient-to-r from-danger via-warning to-alert bg-clip-text text-transparent">
            Satu Menit
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-muted max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Latih insting bertahan hidupmu dalam <span className="text-danger font-semibold">60 detik</span>.
          <br className="hidden sm:block" />
          Simulasi bencana interaktif berbasis AI untuk kesiapsiagaan masyarakat Indonesia.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#simulasi"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-danger to-warning text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-danger/40 hover:-translate-y-1 hover:brightness-110 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <span className="text-2xl">🎮</span>
          Mulai Simulasi
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.a>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {/* Skor Kerentanan */}
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold font-[var(--font-heading)] text-white">
              <AnimatedCounter value={43} decimals={1} suffix="%" duration={2.5} />
            </div>
            <div className="text-xs text-muted mt-1">Skor Kerentanan</div>
          </div>
          {/* Negara Paling Rawan */}
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold font-[var(--font-heading)] text-white">
              <AnimatedCounter value={2} prefix="#" duration={2} />
            </div>
            <div className="text-xs text-muted mt-1">Negara Paling Rawan</div>
          </div>
          {/* AI Banner */}
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold font-[var(--font-heading)] text-white">
              AI
            </div>
            <div className="text-xs text-muted mt-1">Powered By Gemini</div>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
