"use client";

import { motion } from "framer-motion";
import { Share2 } from "lucide-react";

interface GameOverPanelProps {
  survived?: boolean;
  survivalTip: string;
  onRestart: () => void;
}

export default function GameOverPanel({ survived = false, survivalTip, onRestart }: GameOverPanelProps) {
  const handleShare = async () => {
    const shareText = survived 
      ? "Saya berhasil SELAMAT dari simulasi bencana di Skenario Satu Menit! Bisakah kamu bertahan hidup sepertiku? 🚨 #SkenarioSatuMenit #KesiapsiagaanBencana"
      : "Saya GAGAL bertahan hidup di simulasi bencana Skenario Satu Menit... Ternyata mengambil keputusan darurat itu sangat sulit! Coba mainkan! 🚨 #SkenarioSatuMenit";
      
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Skenario Satu Menit - Hasil Simulasi",
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(shareText + " " + window.location.href);
      alert("Teks berhasil disalin ke clipboard!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Status Header */}
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className={`text-center py-6 rounded-2xl ${
          survived
            ? "glass glow-safe border border-safe/20"
            : "glass glow-danger border border-danger/20"
        }`}
      >
        <motion.span
          className="text-5xl block mb-3"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {survived ? "🎉" : "💀"}
        </motion.span>
        <h3
          className={`font-[var(--font-heading)] text-2xl sm:text-3xl font-black tracking-wider ${
            survived ? "text-safe text-glow-safe" : "text-danger text-glow-danger"
          }`}
        >
          {survived ? "KAMU SELAMAT!" : "GAME OVER"}
        </h3>
        <p className="text-sm text-muted mt-2">
          {survived ? "Keputusanmu menyelamatkan nyawamu." : "Takdir berkata lain kali ini."}
        </p>
      </motion.div>

      {/* Survival Tip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-5 sm:p-6 border border-alert/10"
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl shrink-0">💡</span>
          <div>
            <h4 className="font-semibold text-alert text-sm font-[var(--font-heading)] uppercase tracking-wider mb-2">
              Evaluasi & Tips Keselamatan
            </h4>
            <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
              {survivalTip}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <motion.button
          onClick={handleShare}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 py-3.5 rounded-xl border border-white/20 glass hover:bg-white/10 text-white font-bold text-sm tracking-wide cursor-pointer flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4" /> Bagikan Hasil
        </motion.button>
        <motion.button
          onClick={onRestart}
          whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(255,45,85,0.3)" }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-danger to-warning text-white font-bold text-sm tracking-wide cursor-pointer"
        >
          🔄 Mulai Ulang Simulasi
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
