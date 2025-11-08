"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Rocket, Heart, Coffee } from "lucide-react";
import Image from "next/image";
import AnimatedCode from "@/components/AnimatedCode";
import TextReveal from "@/components/TextReveal";
import ShineEffect from "@/components/ShineEffect";

const stats = [
  { icon: Code, label: "Projects", value: "15+" },
  { icon: Coffee, label: "Cups of Coffee", value: "∞" },
  { icon: Heart, label: "Passion", value: "100%" },
  { icon: Rocket, label: "Experience", value: "2+ Years" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            {/* Profile Photo - Morphing Shape */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex justify-center mb-8"
            >
              <div className="relative group">
                {/* Animated Gradient Border */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary-400 via-cyan-400 to-purple-500 opacity-70 blur-sm"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    width: "calc(100% + 8px)",
                    height: "calc(100% + 8px)",
                    left: "-4px",
                    top: "-4px",
                    borderRadius: "50%",
                  }}
                />
                
                {/* Morphing Container */}
                <motion.div
                  className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden bg-dark-200 shadow-2xl"
                  initial={{
                    borderRadius: "50%",
                  }}
                  whileHover={{
                    borderRadius: "20%",
                    rotate: [0, -5, 5, 0],
                    scale: 1.05,
                  }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                >
                  {/* Inner Shadow for Depth */}
                  <div className="absolute inset-0 shadow-inner" />
                  
                  {/* Profile Image */}
                  <motion.div
                    className="relative w-full h-full"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Image
                      src="/images/profile/profile.png"
                      alt="Luthfi"
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                  
                  {/* Overlay Gradient on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-transparent to-cyan-500/0"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.3 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
                
                {/* Corner Decorations */}
                <motion.div
                  className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-primary-400"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6, duration: 0.3 }}
                />
                <motion.div
                  className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.3 }}
                />
              </div>
            </motion.div>

            <TextReveal delay={0.4}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <ShineEffect>
                  <span className="text-gradient">About Me</span>
                </ShineEffect>
              </h2>
            </TextReveal>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: "100px" } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="h-1 bg-gradient-to-r from-primary-500 to-cyan-400 mx-auto rounded-full"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="glass-dark rounded-xl p-8 md:p-12 mb-12 shadow-xl relative overflow-hidden group"
            whileHover={{ scale: 1.01 }}
          >
            {/* Shine overlay on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
            />
            <p className="text-lg text-gray-300 leading-relaxed mb-6 font-mono">
              <span className="text-primary-400">const</span>{" "}
              <span className="text-cyan-400">aboutMe</span> ={" "}
              <span className="text-yellow-400">{"{"}</span>
            </p>
            <div className="pl-6 space-y-4 font-mono">
              <p className="text-gray-300">
                <span className="text-green-400">name:</span>{" "}
                <span className="text-primary-300">&quot;Luthfi&quot;</span>,
              </p>
              <p className="text-gray-300">
                <span className="text-green-400">role:</span>{" "}
                <span className="text-primary-300">&quot;Software Developer&quot;</span>,
              </p>
              <p className="text-gray-300">
                <span className="text-green-400">passion:</span>{" "}
                <span className="text-primary-300">
                  [&quot;Web Development&quot;, &quot;Mobile Apps&quot;, &quot;AI/ML&quot;]
                </span>
                ,
              </p>
              <p className="text-gray-300">
                <span className="text-green-400">location:</span>{" "}
                <span className="text-primary-300">&quot;Indonesia&quot;</span>,
              </p>
              <p className="text-gray-300">
                <span className="text-green-400">learning:</span>{" "}
                <span className="text-primary-300">true</span>
              </p>
            </div>
            <p className="text-gray-300 font-mono mt-4">
              <span className="text-yellow-400">{"}"}</span>;
            </p>

            <p className="text-gray-400 mt-8 leading-relaxed text-lg">
              I&apos;m a passionate software developer who crafts exceptional digital
              experiences. My expertise spans web and mobile development, where I
              blend cutting-edge technology with intuitive design to build
              applications that not only function flawlessly but also deliver
              outstanding user experiences. I thrive on exploring emerging
              technologies and transforming innovative ideas into impactful
              solutions that solve real-world problems.
            </p>
          </motion.div>

          {/* Animated Code Snippets */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mb-12"
          >
            <AnimatedCode />
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
                }
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-dark rounded-lg p-6 text-center group"
              >
                <stat.icon className="w-8 h-8 text-primary-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold text-gradient mb-2 font-mono">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 font-mono">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

