"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Code2 } from "lucide-react";
import Typewriter from "@/components/Typewriter";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import MagneticButton from "@/components/MagneticButton";
import TextReveal from "@/components/TextReveal";
import ShineEffect from "@/components/ShineEffect";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-300 via-dark-200 to-dark-100" />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.15),transparent_50%)]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => {
          const size = Math.random() * 3 + 1;
          const duration = Math.random() * 5 + 3;
          return (
            <motion.div
              key={i}
              className="absolute bg-primary-400 rounded-full"
              style={{
                width: size,
                height: size,
                boxShadow: `0 0 ${size * 4}px rgba(20, 184, 166, 0.5)`,
              }}
              initial={{
                x: typeof window !== "undefined" ? Math.random() * window.innerWidth : 0,
                y: typeof window !== "undefined" ? Math.random() * window.innerHeight : 0,
              }}
              animate={{
                x: typeof window !== "undefined" 
                  ? [null, Math.random() * window.innerWidth] 
                  : 0,
                y: typeof window !== "undefined" 
                  ? [null, Math.random() * window.innerHeight] 
                  : 0,
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            />
          );
        })}
        
        {/* Floating geometric shapes */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute border-2 border-primary-400/20"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
            }}
            initial={{
              x: typeof window !== "undefined" ? Math.random() * window.innerWidth : 0,
              y: typeof window !== "undefined" ? Math.random() * window.innerHeight : 0,
              rotate: 0,
            }}
            animate={{
              y: typeof window !== "undefined" 
                ? [null, (Math.random() - 0.5) * window.innerHeight * 0.5] 
                : 0,
              x: typeof window !== "undefined" 
                ? [null, (Math.random() - 0.5) * window.innerWidth * 0.3] 
                : 0,
              rotate: [0, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <InteractiveTerminal />
          </motion.div>

          {/* Main Content */}
          <div className="space-y-6">
            <TextReveal delay={0.3}>
              <h1 className="text-5xl md:text-7xl font-bold mb-4">
                <ShineEffect>
                  <span className="text-gradient bg-clip-text">
                    Hello, I&apos;m Luthfi
                  </span>
                </ShineEffect>
              </h1>
            </TextReveal>

            <TextReveal delay={0.5}>
              <div className="text-2xl md:text-4xl font-mono mb-6 text-gray-300 min-h-[60px]">
                <Typewriter
                  words={[
                    "Software Developer",
                    "Full Stack Engineer",
                    "ML Engineer",
                    "Data Scientist",
                    "AI Enthusiast",
                  ]}
                  typingSpeed={100}
                  deletingSpeed={50}
                  pauseTime={2000}
                />
              </div>
            </TextReveal>

            <TextReveal delay={0.7}>
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
                Passionate developer crafting innovative solutions with cutting-edge
                technology. Specialized in web development, mobile apps, AI, machine learning,
                and data science to build intelligent systems that solve real-world problems.
              </p>
            </TextReveal>

            {/* CTA Buttons with Enhanced Effects */}
            <TextReveal delay={0.9}>
              <div className="flex flex-wrap justify-center gap-4">
                <MagneticButton href="#projects">
                  <motion.div 
                    className="glass px-8 py-4 rounded-lg font-mono text-sm font-semibold text-white hover:bg-primary-600/20 border-primary-500/50 transition-all group flex items-center space-x-2 backdrop-blur-md relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Animated background gradient */}
                    <motion.span 
                      className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-primary-500/30 to-primary-500/0"
                      animate={{
                        x: ["-200%", "200%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    {/* Glowing border effect */}
                    <motion.span
                      className="absolute inset-0 rounded-lg"
                      animate={{
                        boxShadow: [
                          "0 0 0 0 rgba(20, 184, 166, 0.4)",
                          "0 0 20px 5px rgba(20, 184, 166, 0)",
                        ],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    />
                    <motion.div
                      animate={{ rotate: [0, 12, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Code2 className="w-4 h-4 relative z-10" />
                    </motion.div>
                    <span className="relative z-10">View Projects</span>
                  </motion.div>
                </MagneticButton>

                <MagneticButton href="#contact">
                  <motion.div 
                    className="glass px-8 py-4 rounded-lg font-mono text-sm font-semibold text-primary-400 hover:text-white hover:bg-primary-500/20 border-primary-500/50 transition-all group flex items-center space-x-2 backdrop-blur-md relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Animated background */}
                    <motion.span 
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/30 to-cyan-500/0"
                      animate={{
                        x: ["-200%", "200%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                        delay: 0.5,
                      }}
                    />
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Download className="w-4 h-4 relative z-10" />
                    </motion.div>
                    <span className="relative z-10">Get In Touch</span>
                  </motion.div>
                </MagneticButton>
              </div>
            </TextReveal>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center text-gray-400 hover:text-primary-400 transition-colors"
        >
          <span className="font-mono text-xs mb-2">scroll</span>
          <ArrowDown className="w-6 h-6" />
        </motion.a>
      </motion.div>
    </section>
  );
}

