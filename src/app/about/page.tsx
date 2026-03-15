"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

const features = [
  {
    icon: "🤖",
    title: "AI-Powered Scenarios",
    desc: "Simulasi berbasis Gemini AI yang menghasilkan skenario unik setiap kali dimainkan.",
  },
  {
    icon: "🌍",
    title: "Data Real-Time BMKG",
    desc: "Integrasi langsung dengan data gempa terbaru dari BMKG untuk informasi terkini.",
  },
  {
    icon: "📚",
    title: "Edukatif & Berbasis BNPB",
    desc: "Tips keselamatan berdasarkan panduan resmi BNPB/BMKG untuk kesiapsiagaan nyata.",
  },
  {
    icon: "🎮",
    title: "Interaktif & Menarik",
    desc: "Format choose-your-adventure yang membuat belajar kesiapsiagaan bencana jadi menyenangkan.",
  },
];

const stats = [
  { value: "43.5%", label: "Skor Kerentanan Indonesia" },
  { value: "#2", label: "Peringkat Rawan Bencana Dunia" },
  { value: "5,000+", label: "Bencana per Tahun" },
  { value: "260 Juta", label: "Penduduk Terpapar Risiko" },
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
                    <span>🎯</span> Misi Kami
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
                      {stat.value}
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
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl p-5 hover:bg-white/5 transition-colors"
                  >
                    <span className="text-2xl mb-3 block">{f.icon}</span>
                    <h3 className="font-semibold text-white text-sm mb-2">{f.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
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
              <div className="space-y-4">
                {[
                  { step: "01", text: "Masukkan lokasi kamu dan pilih jenis bencana yang ingin disimulasikan" },
                  { step: "02", text: "AI Gemini akan membuat skenario bencana yang dramatis dan realistis" },
                  { step: "03", text: "Pilih tindakan A atau B untuk menentukan langkah penyelamatanmu" },
                  { step: "04", text: "Cerita berlanjut berdasarkan pilihanmu — setiap keputusan menentukan" },
                  { step: "05", text: "Dapatkan evaluasi & tips keselamatan berdasarkan panduan resmi BNPB" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 glass rounded-xl p-4"
                  >
                    <span className="shrink-0 w-10 h-10 rounded-lg bg-danger/10 flex items-center justify-center font-[var(--font-heading)] text-sm font-bold text-danger">
                      {item.step}
                    </span>
                    <p className="text-sm text-foreground/80 pt-2">{item.text}</p>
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
              <h2 className="font-[var(--font-heading)] text-lg font-bold text-white mb-6 text-center">
                Tech Stack
              </h2>
              <div className="glass rounded-xl p-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { name: "Next.js 16", desc: "React Framework" },
                    { name: "Gemini AI", desc: "Google AI Model" },
                    { name: "Tailwind CSS v4", desc: "Utility-First CSS" },
                    { name: "Framer Motion", desc: "Animations" },
                    { name: "Pollinations AI", desc: "Image Generation" },
                    { name: "BMKG API", desc: "Real-Time Data" },
                  ].map((tech, i) => (
                    <div key={i} className="text-center p-3 rounded-lg bg-white/5">
                      <div className="text-sm font-semibold text-white">{tech.name}</div>
                      <div className="text-xs text-muted mt-0.5">{tech.desc}</div>
                    </div>
                  ))}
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
