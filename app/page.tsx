"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorTrail from "@/components/CursorTrail";
import ScrollProgress from "@/components/ScrollProgress";
import ParticleBackground from "@/components/ParticleBackground";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Parallax transforms
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  if (!mounted) {
    return null;
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {!loading && (
        <>
          {/* Parallax Background Elements */}
          <motion.div 
            className="fixed inset-0 z-0 pointer-events-none"
            style={{ y: y1 }}
          >
            <ParticleBackground />
          </motion.div>
          
          {/* Floating gradient orbs with parallax */}
          <motion.div
            className="fixed top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl pointer-events-none"
            style={{ y: y2, opacity }}
          />
          <motion.div
            className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"
            style={{ y: y1, opacity }}
          />
          
          <div className="relative z-10">
            <CursorTrail />
            <ScrollProgress />
            <Navigation />
            
            {/* Sections with stagger reveal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
            </motion.div>
            
            <motion.div style={{ y: y1 }}>
              <About />
            </motion.div>
            
            <Skills />
            
            <motion.div style={{ y: y1 }}>
              <Projects />
            </motion.div>
            
            <Experience />
            <Education />
            
            <motion.div style={{ y: y1 }}>
              <Contact />
            </motion.div>
            
            <Footer />
          </div>
        </>
      )}
    </main>
  );
}

