"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
  Bot, Globe2, BookOpenCheck, Gamepad2, Target,
  MapPin, BrainCircuit, MousePointerClick, RefreshCcw, ShieldCheck,
  Code2, Brain, Palette, Sparkles, Radio
} from "lucide-react";

const features = [
  {
    icon: <Bot className="w-8 h-8 text-danger" />,
    title: "Dynamic AI Engine",
    desc: "Simulasi interaktif berbasis Gemini AI dengan mekanik Foreshock otomatis untuk sensasi nyata.",
  },
  {
    icon: <Globe2 className="w-8 h-8 text-warning" />,
    title: "Live Sinkronisasi BMKG",
    desc: "Auto-fill target simulasi dengan gempa sungguhan (real-time) yang baru saja terjadi di Indonesia.",
  },
  {
    icon: <Target className="w-8 h-8 text-info" />,
    title: "Global Stats & Histori",
    desc: "Pantau rasio keselamatan (survivability rate) dan kelola riwayat simulasi dari local storage.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-safe" />,
    title: "Edukasi Taktis BNPB",
    desc: "Dapatkan tips darurat resmi kurikulum BNPB/BMKG di akhir setiap hasil keputusanmu.",
  },
];

const stats = [
  { num: 43, decimals: 1, suffix: "%", label: "Skor Kerentanan Indonesia" },
  { num: 2, prefix: "#", label: "Peringkat Rawan Bencana Dunia" },
  { num: 5000, suffix: "+", label: "Bencana per Tahun" },
  { num: 260, suffix: " Juta", label: "Penduduk Terpapar Risiko" },
];

export default function About() {
  return (
    <>
      <ParticleBackground />

      <div className="relative z-10">
        <Navbar />

        <main className="min-h-screen pt-24 pb-12 px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center mb-16"
            >
              <span className="text-5xl mb-4 block">⚡</span>
              <h1 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
                Tentang{" "}
                <span className="bg-gradient-to-r from-danger to-warning bg-clip-text text-transparent">
                  Skenario Satu Menit
                </span>
              </h1>
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                Game simulasi kesiapsiagaan bencana berbasis AI yang membantu masyarakat
                Indonesia berlatih mengambil keputusan cepat dan tepat saat bencana terjadi.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <div className="gradient-border">
                <div className="glass rounded-2xl p-6 sm:p-8">
                  <h2 className="font-[var(--font-heading)] text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-danger" /> Misi Kami
                  </h2>
                  <p className="text-foreground/80 leading-relaxed text-sm sm:text-base">
                    Indonesia menduduki peringkat kedua negara paling rawan terhadap bencana alam di dunia.
                    Skenario Satu Menit hadir sebagai solusi digital yang memanfaatkan kecerdasan buatan
                    untuk melatih masyarakat dalam mengambil keputusan kritis saat menghadapi bencana alam.
                    Melalui simulasi interaktif berbasis AI, pengguna dapat memahami prosedur keselamatan
                    yang benar — kapan saja, dimana saja, tanpa harus menunggu bencana datang terlebih dahulu.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Stats */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="font-[var(--font-heading)] text-lg font-bold text-white mb-6 text-center">
                Mengapa Ini Penting?
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl p-4 text-center"
                  >
                    <div className="font-[var(--font-heading)] text-xl sm:text-2xl font-bold text-danger mb-1">
                      <AnimatedCounter value={stat.num} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} duration={2} />
                    </div>
                    <div className="text-xs text-muted">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Features */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="font-[var(--font-heading)] text-lg font-bold text-white mb-6 text-center">
                Fitur Utama
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative overflow-hidden glass rounded-2xl p-6 hover:bg-white/5 transition-all outline outline-1 outline-white/5 hover:outline-danger/30"
                  >
                    <div className="absolute -right-6 -top-6 opacity-5 group-hover:scale-110 group-hover:opacity-10 transition-all duration-500 [&>svg]:w-32 [&>svg]:h-32">
                      {f.icon}
                    </div>
                    <div className="mb-4">{f.icon}</div>
                    <h3 className="font-bold text-white text-base mb-2">{f.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* How it works */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="font-[var(--font-heading)] text-lg font-bold text-white mb-6 text-center">
                Cara Bermain
              </h2>
              <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:border-l-0 space-y-8 md:space-y-0 md:grid md:grid-cols-5 md:gap-4 md:pt-8 mt-10">
                {/* Horizontal line for desktop */}
                <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-danger/0 via-danger/20 to-warning/0" />

                {[
                  { icon: <MapPin />, title: "Lokasi", text: "Pilih lokasi kamu dan jenis bencana" },
                  { icon: <BrainCircuit />, title: "AI Skenario", text: "Skenario dramatis dibuat secara instan" },
                  { icon: <MousePointerClick />, title: "Tindakan", text: "Pilih aksi darurat A atau B" },
                  { icon: <RefreshCcw />, title: "Hasil Akhir", text: "Setiap keputusan punya konsekuensi" },
                  { icon: <ShieldCheck />, title: "Evaluasi", text: "Baca tips keselamatan resmi BNPB" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="relative pl-8 md:pl-0 md:text-center group"
                  >
                    {/* Timeline Node */}
                    <div className="absolute left-[-33px] top-1 md:relative md:left-0 md:top-0 md:mx-auto md:mb-4 w-12 h-12 rounded-xl bg-background border border-danger/30 flex items-center justify-center text-danger shadow-[0_0_15px_rgba(255,45,85,0.2)] group-hover:bg-danger/10 group-hover:scale-110 transition-all z-10">
                      <div className="w-5 h-5 [&>svg]:w-full [&>svg]:h-full">{item.icon}</div>
                    </div>
                    {/* Content */}
                    <div className="glass p-4 rounded-xl border border-white/5 hover:border-danger/30 transition-colors h-full">
                       <div className="text-xs font-[var(--font-heading)] font-bold text-danger mb-1">TAHAP 0{i+1}</div>
                       <h4 className="text-sm font-bold w-full text-white mb-2">{item.title}</h4>
                       <p className="text-xs text-muted leading-relaxed">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Tech Stack */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="font-[var(--font-heading)] text-lg font-bold text-white mt-32 mb-6 text-center">
                Tech Stack
              </h2>
              <div className="glass rounded-xl p-6 overflow-hidden relative">
                {/* Left/Right Gradient Fades */}
                <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[#1a1a2e] to-transparent z-10 pointer-events-none rounded-l-xl" />
                <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[#1a1a2e] to-transparent z-10 pointer-events-none rounded-r-xl" />

                <div className="flex relative">
                  <style>{`
                    @keyframes marqueeLoop {
                      0% { transform: translateX(0%); }
                      100% { transform: translateX(-50%); }
                    }
                    .animate-marquee {
                      animation: marqueeLoop 15s linear infinite;
                      will-change: transform;
                    }
                    .animate-marquee:hover {
                      animation-play-state: paused;
                    }
                  `}</style>
                  <div className="flex shrink-0 gap-4 animate-marquee">
                    {[
                      { icon: <Code2 />, name: "Next.js 16", desc: "React Framework" },
                      { icon: <Brain />, name: "Gemini AI", desc: "Google AI Model" },
                      { icon: <Palette />, name: "Tailwind CSS v4", desc: "Utility-First CSS" },
                      { icon: <Sparkles />, name: "Framer Motion", desc: "Animations" },
                      { icon: <Radio />, name: "BMKG API", desc: "Real-Time Data" },
                      // Duplicate for seamless loop
                      { icon: <Code2 />, name: "Next.js 16", desc: "React Framework" },
                      { icon: <Brain />, name: "Gemini AI", desc: "Google AI Model" },
                      { icon: <Palette />, name: "Tailwind CSS v4", desc: "Utility-First CSS" },
                      { icon: <Sparkles />, name: "Framer Motion", desc: "Animations" },
                      { icon: <Radio />, name: "BMKG API", desc: "Real-Time Data" },
                    ].map((tech, i) => (
                      <div
                        key={i}
                        className="w-[200px] shrink-0 flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                      >
                        <div className="text-2xl">{tech.icon}</div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {tech.name}
                          </div>
                          <div className="text-xs text-muted mt-0.5">
                            {tech.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* IDCamp Challenge */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass rounded-2xl p-6 sm:p-8 border border-alert/10 text-center">
                <span className="text-3xl mb-3 block">🏆</span>
                <h2 className="font-[var(--font-heading)] text-lg font-bold text-alert mb-2">
                  IDCamp 2025 Developer Challenge
                </h2>
                <p className="text-sm text-muted mb-1">
                  &ldquo;Small Apps for Big Preparedness&rdquo;
                </p>
                <p className="text-xs text-muted/60">
                  Solusi Digital untuk Kesiapsiagaan Bencana
                </p>
              </div>
            </motion.section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
