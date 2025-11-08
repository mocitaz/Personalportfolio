"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-8 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-sm text-gray-400"
          >
            Designed & developed by{" "}
            <span className="text-gray-200 font-medium">Luthfi</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-sm text-gray-500"
          >
            © {new Date().getFullYear()} — All rights reserved
          </motion.p>
        </div>
      </div>
    </footer>
  );
}

