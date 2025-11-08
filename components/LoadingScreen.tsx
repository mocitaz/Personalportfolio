"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const loadingSteps = [
    "Initializing system...",
    "Loading components...",
    "Compiling TypeScript...",
    "Bundling assets...",
    "Optimizing performance...",
    "Ready to deploy!",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 600);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, [onComplete, loadingSteps.length]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[9999] bg-dark-300 flex items-center justify-center"
      >
        <div className="max-w-2xl mx-auto px-6 text-center">
          {/* Logo/Title */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-6xl font-bold font-mono text-gradient mb-2">
              luthfafiworks
            </h1>
            <p className="text-gray-400 font-mono">Building portfolio...</p>
          </motion.div>

          {/* Code Compilation Display */}
          <div className="glass-dark rounded-xl p-6 mb-6 text-left font-mono">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-gray-400 ml-2">compiler</span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="text-green-400">
                ✓ <span className="text-gray-300">System initialized</span>
              </div>
              <div className="text-green-400">
                ✓ <span className="text-gray-300">Dependencies loaded</span>
              </div>
              {currentStep > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-cyan-400"
                >
                  → <span className="text-gray-300">{loadingSteps[currentStep]}</span>
                </motion.div>
              )}
              {loadingProgress >= 100 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-400 font-semibold"
                >
                  ✓ Build successful!
                </motion.div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative h-2 bg-dark-200 rounded-full overflow-hidden mb-4">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary-500 to-cyan-400"
              initial={{ width: "0%" }}
              animate={{ width: `${loadingProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Percentage */}
          <div className="text-gray-400 font-mono text-sm">
            {loadingProgress}%
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

