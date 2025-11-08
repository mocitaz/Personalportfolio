"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className }: GlitchTextProps) {
  return (
    <motion.div
      className={cn("relative inline-block", className)}
      whileHover={{
        scale: 1.05,
      }}
    >
      <span className="relative z-10">{text}</span>
      <motion.span
        className="absolute inset-0 z-0 text-red-500"
        animate={{
          x: [0, -2, 2, -2, 0],
          opacity: [0, 0.5, 0, 0.5, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 3,
        }}
        style={{ clipPath: "inset(0 50% 0 0)" }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute inset-0 z-0 text-cyan-400"
        animate={{
          x: [0, 2, -2, 2, 0],
          opacity: [0, 0.5, 0, 0.5, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 3,
        }}
        style={{ clipPath: "inset(0 0 0 50%)" }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}

