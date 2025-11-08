"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SkillNetwork from "@/components/SkillNetwork";
import TextReveal from "@/components/TextReveal";
import ShineEffect from "@/components/ShineEffect";

const skillCategories = [
  {
    name: "Frontend",
    skills: [
      { name: "React", level: 90, color: "from-blue-400 to-cyan-400" },
      { name: "Next.js", level: 85, color: "from-gray-400 to-white" },
      { name: "TypeScript", level: 88, color: "from-blue-500 to-blue-600" },
      { name: "Tailwind CSS", level: 92, color: "from-cyan-400 to-teal-400" },
      { name: "Vue.js", level: 75, color: "from-green-400 to-emerald-400" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 87, color: "from-green-500 to-emerald-500" },
      { name: "Express", level: 85, color: "from-gray-400 to-gray-600" },
      { name: "Python", level: 82, color: "from-yellow-400 to-blue-500" },
      { name: "PostgreSQL", level: 80, color: "from-blue-600 to-blue-700" },
      { name: "MongoDB", level: 78, color: "from-green-500 to-green-600" },
    ],
  },
  {
    name: "Mobile & Others",
    skills: [
      { name: "React Native", level: 80, color: "from-cyan-500 to-blue-500" },
      { name: "Flutter", level: 75, color: "from-blue-400 to-cyan-400" },
      { name: "Docker", level: 85, color: "from-blue-500 to-blue-600" },
      { name: "AWS", level: 75, color: "from-orange-400 to-orange-500" },
      { name: "Git", level: 90, color: "from-orange-500 to-red-500" },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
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
                  <span className="text-gradient">Skills & Technologies</span>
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

          {/* Interactive Skill Network */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="glass-dark rounded-xl p-8 mb-12 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-primary-400 mb-6 font-mono text-center">
              Skills Network
            </h3>
            <SkillNetwork />
          </motion.div>

          <div className="space-y-12">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ delay: 0.3 + categoryIndex * 0.2 }}
                whileHover={{ scale: 1.01, y: -4 }}
                className="glass-dark rounded-xl p-6 md:p-8 shadow-xl relative overflow-hidden group"
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                {/* Decorative corner elements */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-400/10 to-transparent rounded-bl-full"
                  initial={{ scale: 0, rotate: -45 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.4 + categoryIndex * 0.2, duration: 0.5 }}
                />
                
                <div className="relative z-10">
                  <motion.h3 
                    className="text-2xl font-bold text-primary-400 mb-6 font-mono flex items-center gap-2"
                    whileHover={{ x: 5 }}
                  >
                    <motion.span
                      className="w-2 h-2 bg-primary-400 rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    {category.name}
                  </motion.h3>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          isInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -20 }
                        }
                        transition={{
                          delay: 0.4 + categoryIndex * 0.2 + skillIndex * 0.1,
                        }}
                        whileHover={{ x: 5 }}
                        className="group/skill"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300 font-mono group-hover/skill:text-primary-400 transition-colors">
                            {skill.name}
                          </span>
                          <motion.span 
                            className="text-primary-400 font-mono text-sm font-bold"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={
                              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }
                            }
                            transition={{
                              delay: 0.6 + categoryIndex * 0.2 + skillIndex * 0.1,
                            }}
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="h-3 bg-dark-200 rounded-full overflow-hidden relative group-hover/skill:shadow-lg group-hover/skill:shadow-primary-500/20 transition-shadow">
                          {/* Background shimmer effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                            animate={{
                              x: ["-100%", "200%"],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatDelay: 3,
                              ease: "easeInOut",
                            }}
                          />
                          {/* Skill bar with glow effect */}
                          <motion.div
                            className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                            initial={{ width: 0 }}
                            animate={
                              isInView ? { width: `${skill.level}%` } : { width: 0 }
                            }
                            transition={{
                              delay: 0.5 + categoryIndex * 0.2 + skillIndex * 0.1,
                              duration: 1.2,
                              ease: "easeOut",
                            }}
                            whileHover={{
                              boxShadow: "0 0 20px rgba(20, 184, 166, 0.5)",
                            }}
                          >
                            {/* Animated glow on the edge */}
                            <motion.div
                              className="absolute right-0 top-0 bottom-0 w-1 bg-white rounded-full shadow-lg shadow-white/50"
                              animate={{
                                opacity: [0.5, 1, 0.5],
                              }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            />
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

