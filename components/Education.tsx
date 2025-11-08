"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import Image from "next/image";
import TextReveal from "@/components/TextReveal";
import ShineEffect from "@/components/ShineEffect";

const educations = [
  {
    degree: "Bachelor of Computer Science (Informatics)",
    university: "Telkom University",
    location: "Bandung, Indonesia",
    period: "2021 - 2025",
    description: [
      "Authored and submitted an international scientific paper in Data Science, which is indexed in Scopus, presenting findings based on the analysis of 40,000 datasets and research cases.",
    ],
    logo: "/images/education/educationlogo.png",
  },
];

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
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
                  <span className="text-gradient">Education</span>
                </ShineEffect>
              </h2>
            </TextReveal>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: "100px" } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="h-1 bg-gradient-to-r from-primary-500 to-cyan-400 mx-auto rounded-full"
            />
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Animated Timeline Line */}
              <motion.div 
                className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-primary-500 to-cyan-400 hidden md:block"
                initial={{ height: 0 }}
                animate={isInView ? { height: "100%" } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              />

              <div className="space-y-12">
                {educations.map((edu, index) => (
                  <motion.div
                    key={edu.period}
                    initial={{ opacity: 0, x: -50 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }
                    }
                    transition={{ delay: 0.2 + index * 0.2 }}
                    whileHover={{ x: 5, scale: 1.01 }}
                    className="relative group"
                  >
                    {/* Animated Timeline Dot */}
                    <motion.div 
                      className="absolute left-8 transform -translate-x-1/2 hidden md:block z-10"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={isInView ? { scale: 1, rotate: 0 } : {}}
                      transition={{ delay: 0.3 + index * 0.2, type: "spring" }}
                    >
                      <div className="relative">
                        <motion.div
                          className="w-4 h-4 bg-primary-400 rounded-full border-4 border-dark-300"
                          animate={{
                            boxShadow: [
                              "0 0 0 0 rgba(20, 184, 166, 0.7)",
                              "0 0 0 10px rgba(20, 184, 166, 0)",
                            ],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </motion.div>

                    <div className="md:ml-24 glass-dark rounded-xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                      {/* Hover gradient effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <div className="relative z-10">
                      {/* University Logo */}
                      <div className="flex items-start gap-6 mb-6">
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 glass rounded-lg p-3 flex items-center justify-center">
                            <Image
                              src={edu.logo}
                              alt={edu.university}
                              width={80}
                              height={80}
                              className="object-contain"
                            />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-primary-400 font-mono mb-2">
                            {edu.degree}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-gray-400 mb-4">
                            <div className="flex items-center space-x-2">
                              <GraduationCap className="w-4 h-4" />
                              <span className="font-mono">{edu.university}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4" />
                              <span className="font-mono">{edu.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4" />
                              <span className="font-mono">{edu.period}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="space-y-3">
                        {edu.description.map((item, itemIndex) => (
                          <motion.div
                            key={itemIndex}
                            initial={{ opacity: 0, y: 10 }}
                            animate={
                              isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                            }
                            transition={{ delay: 0.4 + index * 0.2 + itemIndex * 0.1 }}
                            whileHover={{ scale: 1.02, x: 5 }}
                            className="flex items-start gap-3 p-4 bg-dark-200/50 rounded-lg border border-white/10 hover:border-yellow-400/30 hover:bg-yellow-400/5 transition-all cursor-default"
                          >
                            <motion.div
                              animate={{
                                rotate: [0, 10, -10, 0],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            >
                              <Award className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                            </motion.div>
                            <p className="text-gray-300 leading-relaxed">
                              {item}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

