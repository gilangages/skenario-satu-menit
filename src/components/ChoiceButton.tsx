"use client";

import { motion } from "framer-motion";

interface ChoiceButtonProps {
  id: "A" | "B";
  text: string;
  onClick: () => void;
  index: number;
}

export default function ChoiceButton({ id, text, onClick, index }: ChoiceButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: id === "A" ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.8 + index * 0.15 }}
      whileHover={{
        scale: 1.02,
        boxShadow:
          id === "A"
            ? "0 0 25px rgba(255,45,85,0.3)"
            : "0 0 25px rgba(255,107,53,0.3)",
      }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="group relative w-full text-left glass rounded-xl p-4 sm:p-5 border border-border hover:border-danger/30 transition-all cursor-pointer overflow-hidden"
    >
      {/* Hover gradient */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          id === "A"
            ? "bg-gradient-to-r from-danger/10 to-transparent"
            : "bg-gradient-to-r from-warning/10 to-transparent"
        }`}
      />

      <div className="relative flex items-start gap-3">
        <span
          className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm font-[var(--font-heading)] ${
            id === "A"
              ? "bg-danger/20 text-danger"
              : "bg-warning/20 text-warning"
          }`}
        >
          {id}
        </span>
        <span className="text-sm sm:text-base text-foreground/80 group-hover:text-white transition-colors leading-relaxed pt-0.5">
          {text}
        </span>
      </div>
    </motion.button>
  );
}
