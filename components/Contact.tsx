"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, Github, Linkedin, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import TextReveal from "@/components/TextReveal";
import ShineEffect from "@/components/ShineEffect";

const socialLinks = [
  { icon: Github, href: "https://github.com/mocitaz", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/luthfafi",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/luthfafi",
    label: "Instagram",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Terima kasih! Pesan Anda sudah terkirim.");
      setFormData({ name: "", email: "", message: "" });
    }, 1000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <TextReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <ShineEffect>
                  <span className="text-gradient">Get In Touch</span>
                </ShineEffect>
              </h2>
            </TextReveal>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: "100px" } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="h-1 bg-gradient-to-r from-primary-500 to-cyan-400 mx-auto rounded-full"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-gray-400 mt-4 max-w-2xl mx-auto"
            >
              Tertarik untuk berkolaborasi? Atau ada pertanyaan? Jangan ragu
              untuk menghubungi saya!
            </motion.p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="glass-dark rounded-xl p-8 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-primary-400 mb-6 font-mono">
                Let&apos;s Connect
              </h3>

              <div className="space-y-6 mb-8">
                <motion.a
                  href="mailto:luthfafipro@gmail.com"
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="flex items-center space-x-4 text-gray-300 hover:text-primary-400 transition-colors group"
                >
                  <div className="w-12 h-12 glass rounded-lg flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                    <Mail className="w-6 h-6 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 font-mono">Email</div>
                    <div className="font-mono">luthfafipro@gmail.com</div>
                  </div>
                </motion.a>
              </div>

              <div>
                <div className="text-sm text-gray-400 mb-4 font-mono">
                  Social Media
                </div>
                <div className="flex space-x-4">
                  {socialLinks.map((social, socialIndex) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + socialIndex * 0.1 }}
                      whileHover={{ scale: 1.2, y: -5, rotate: [0, -10, 10, 0] }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-primary-400 hover:bg-primary-500/20 transition-all relative group"
                    >
                      {/* Animated glow on hover */}
                      <motion.div
                        className="absolute inset-0 bg-primary-500/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      <social.icon className="w-6 h-6 relative z-10" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              onSubmit={handleSubmit}
              className="glass-dark rounded-xl p-8 shadow-xl"
            >
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-mono text-gray-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-dark-200 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500 transition-colors font-mono"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-mono text-gray-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-dark-200 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500 transition-colors font-mono"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-mono text-gray-400 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-dark-200 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500 transition-colors font-mono resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-cyan-500 text-white rounded-lg font-mono font-semibold flex items-center justify-center space-x-2 transition-all",
                    isSubmitting && "opacity-50 cursor-not-allowed"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

