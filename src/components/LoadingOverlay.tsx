"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const loadingMessages = [
  "AI sedang menganalisis skenario...",
  "Menyusun narasi bencana...",
  "Menghitung probabilitas keselamatan...",
  "Merancang pilihan hidupmu...",
  "Simulasi hampir siap...",
];

interface LoadingOverlayProps {
  isVisible: boolean;
}

export default function LoadingOverlay({ isVisible }: LoadingOverlayProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    setMessageIndex(0);
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 backdrop-blur-md"
        >
          <div className="text-center px-6">
            {/* Radar Animation */}
            <div className="relative w-24 h-24 mx-auto mb-8">
              {/* Outer rings */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-danger/20"
                animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-danger/20"
                animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-danger/20"
                animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
              />

              {/* Center dot */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-danger to-warning"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>

              {/* Sweep line */}
              <motion.div
                className="absolute top-1/2 left-1/2 w-10 h-[2px] origin-left bg-gradient-to-r from-danger to-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                style={{ marginTop: "-1px" }}
              />
            </div>

            {/* Loading text */}
            <AnimatePresence mode="wait">
              <motion.p
                key={messageIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-base sm:text-lg font-medium text-foreground/80"
              >
                {loadingMessages[messageIndex]}
              </motion.p>
            </AnimatePresence>

            <p className="text-xs text-muted mt-3">Powered by Gemini AI</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
