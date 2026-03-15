"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative px-4 py-12 mt-10"
    >
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-danger/40 to-transparent" />

      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl">⚡</span>
          <span className="font-[var(--font-heading)] font-bold text-sm tracking-wider text-white">
            SKENARIO<span className="text-danger">1</span>MENIT
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
          Simulasi kesiapsiagaan bencana berbasis AI untuk meningkatkan
          kesiapan masyarakat Indonesia menghadapi bencana alam.
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {["Next.js", "Gemini AI", "Tailwind CSS", "Framer Motion", "BMKG API"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-white/5 border border-border text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center justify-center gap-6 text-xs text-muted">
          <Link href="/#simulasi" className="hover:text-white transition-colors">
            Simulasi
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            Tentang
          </Link>
          <a
            href="https://www.dicoding.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Dicoding
          </a>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-border">
          <p className="text-xs text-muted/60">
            &copy; 2026 Skenario Satu Menit — IDCamp Developer Challenge
          </p>
          <p className="text-xs text-muted/40 mt-1">
            Dibuat untuk tantangan &ldquo;Small Apps for Big Preparedness&rdquo;
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
