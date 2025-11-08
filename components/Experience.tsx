"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import ShineEffect from "@/components/ShineEffect";

const experiences = [
  {
    title: "Machine Learning Engineer Intern",
    company: "DBS Foundation Coding Camp (PT Bank DBS Indonesia)",
    location: "Indonesia",
    period: "January 2025 - July 2025",
    description: [
      "Completed a 7-month program in the Machine Learning Engineer track, emphasizing the practical application of Artificial Intelligence and data processing.",
      "Acquired hands-on skills in data analysis with Python, data visualization, and database querying using SQL to achieve measurable improvements in project accuracy and efficiency by 90%.",
      "Analyzed and executed end-to-end machine learning projects, encompassing foundational concepts, comprehensive data processing, and advanced model development.",
      "Developed predictive models and implemented machine learning techniques to solve complex, real-world problems.",
    ],
    technologies: [
      "Python",
      "SQL",
      "Machine Learning",
      "Artificial Intelligence",
      "Data Processing",
      "Predictive Modeling",
    ],
  },
  {
    title: "Web Developer Intern",
    company: "Telkom Metra (PT. Multimedia Nusantara)",
    location: "Indonesia",
    period: "July 2024 - September 2024",
    description: [
      "Designed and developed an automated document numbering feature for the company's internal operational platform (MSIS).",
      "Implemented the feature using the Laravel (PHP) framework to ensure robust and reliable server-side functionality.",
      "Handled full-stack development responsibilities, working on both front-end and back-end components.",
      "Designed and configured a scalable database schema to support future document workflows.",
      "Directly contributed to enhancing operational efficiency by streamlining document tracking, strengthening version control, and minimizing data handling errors.",
    ],
    technologies: [
      "Laravel",
      "PHP",
      "Full-stack Development",
      "Frontend",
      "Backend",
      "Database Design",
      "Version Control",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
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
                  <span className="text-gradient">Experience</span>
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
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.period}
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
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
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

                    <div className="md:ml-24 glass-dark rounded-xl p-6 md:p-8 shadow-xl relative overflow-hidden group">
                      {/* Hover gradient effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <div className="relative z-10">
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-primary-400 font-mono">
                          {exp.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mb-4 text-gray-400">
                        <div className="flex items-center space-x-2">
                          <Briefcase className="w-4 h-4" />
                          <span className="font-mono">{exp.company}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span className="font-mono">{exp.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span className="font-mono">{exp.period}</span>
                        </div>
                      </div>

                      <ul className="space-y-2 mb-6">
                        {exp.description.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="text-gray-300 flex items-start"
                          >
                            <span className="text-primary-400 mr-2 font-mono">
                              &gt;
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={
                              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
                            }
                            transition={{ delay: 0.4 + index * 0.2 + techIndex * 0.05 }}
                            whileHover={{ 
                              scale: 1.1, 
                              y: -2,
                              boxShadow: "0 4px 12px rgba(20, 184, 166, 0.3)"
                            }}
                            className="px-3 py-1 bg-dark-200 text-gray-300 rounded-lg text-xs font-mono border border-white/10 hover:border-primary-400/30 hover:text-primary-400 hover:bg-primary-500/10 transition-all cursor-default"
                          >
                            {tech}
                          </motion.span>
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

