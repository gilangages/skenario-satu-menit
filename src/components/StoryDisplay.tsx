"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface StoryDisplayProps {
  story: string;
  currentStep: number;
  totalSteps?: number;
  imagePrompt?: string;
  onTimeUp?: () => void;
}

export default function StoryDisplay({
  story,
  currentStep,
  totalSteps = 5,
  imagePrompt,
  onTimeUp,
}: StoryDisplayProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [timeLeft, setTimeLeft] = useState(60);

  // Typewriter effect
  useEffect(() => {
    setDisplayedText("");
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < story.length) {
        setDisplayedText(story.slice(0, i + 1));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [story]);

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0) {
      if (onTimeUp) onTimeUp();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  // Image URL constructed from the prompt
  const imageUrl = imagePrompt
    ? `https://image.pollinations.ai/prompt/${encodeURIComponent(
        imagePrompt
      )}?width=800&height=400&nologo=true`
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Header: Step & Timer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i < currentStep
                    ? "w-8 bg-gradient-to-r from-danger to-warning"
                    : i === currentStep
                    ? "w-8 bg-danger/40 animate-pulse-glow"
                    : "w-4 bg-white/10"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-muted font-[var(--font-heading)]">
            TAHAP {currentStep}/{totalSteps}
          </span>
        </div>

        <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-full border border-danger/30">
          <span className="text-sm">⏱️</span>
          <span
            className={`font-[var(--font-heading)] font-bold text-sm ${
              timeLeft <= 10 ? "text-danger animate-pulse" : "text-white"
            }`}
          >
            00:{timeLeft.toString().padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Story text */}
      <div className="glass rounded-2xl p-5 sm:p-6 border-l-2 border-danger/50 mt-4">
        <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
          &ldquo;{displayedText}&rdquo;
          {isTyping && <span className="cursor-blink" />}
        </p>
      </div>
    </motion.div>
  );
}
