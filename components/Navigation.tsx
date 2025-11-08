"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Detect active section
      const sections = navItems.map(item => item.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) setActiveSection(currentSection);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "glass-dark shadow-lg shadow-primary-500/10 py-3 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent py-5"
      )}
    >
      {/* Animated gradient border on scroll */}
      {scrolled && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-500 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
      )}
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between">
          {/* Logo with animated glow */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 group relative"
          >
            <motion.div
              className="absolute -inset-2 bg-gradient-to-r from-primary-500 to-cyan-500 rounded-lg opacity-0 group-hover:opacity-20 blur-xl transition-opacity"
              whileHover={{ scale: 1.1 }}
            />
            <Code className="w-8 h-8 text-primary-400 group-hover:text-primary-300 transition-colors relative z-10" />
            <span className="font-mono text-xl font-bold text-gradient relative z-10">
              luthfafiworks
            </span>
          </motion.a>

          {/* Desktop Menu with bubble indicator */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -2 }}
                  className={cn(
                    "font-mono text-sm px-4 py-2 rounded-lg transition-all relative group",
                    isActive
                      ? "text-primary-400 bg-primary-500/10"
                      : "text-gray-300 hover:text-primary-400"
                  )}
                >
                  {/* Active indicator dot */}
                  {isActive && (
                    <motion.span
                      layoutId="activeSection"
                      className="absolute inset-0 bg-primary-500/10 rounded-lg border border-primary-500/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    {item.name}
                    {isActive && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-1.5 h-1.5 bg-primary-400 rounded-full"
                      />
                    )}
                  </span>
                  {/* Hover underline */}
                  <motion.span 
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" 
                  />
                </motion.a>
              );
            })}
          </div>

          {/* Mobile Menu Button with animation */}
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-gray-300 hover:text-primary-400 transition-colors relative p-2"
          >
            <motion.div
              className="absolute inset-0 bg-primary-500/10 rounded-lg opacity-0 hover:opacity-100 transition-opacity"
            />
            <motion.div
              animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu with stagger animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-dark border-t border-white/10 backdrop-blur-xl"
          >
            <div className="container mx-auto px-6 py-4 space-y-2">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block font-mono py-3 px-4 rounded-lg transition-all relative group",
                      isActive
                        ? "text-primary-400 bg-primary-500/10 border border-primary-500/20"
                        : "text-gray-300 hover:text-primary-400 hover:bg-white/5"
                    )}
                  >
                    <span className="flex items-center justify-between">
                      {item.name}
                      {isActive && (
                        <motion.span
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          className="w-2 h-2 bg-primary-400 rounded-full"
                        />
                      )}
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

