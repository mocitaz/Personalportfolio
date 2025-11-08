"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Code2, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import TextReveal from "@/components/TextReveal";
import ShineEffect from "@/components/ShineEffect";

const projects = [
  {
    title: "Career Management & Job Tracker SaaS",
    description:
      "Full-stack job application tracker that transforms manual spreadsheets into a smart system. Featuring a drag-and-drop Kanban Board, data-driven Conversion Analytics, and an ATS-Friendly CV Builder for Level Pro career management.",
    technologies: ["Laravel", "Livewire", "PHP", "Tailwind CSS", "My SQL"],
    image: "/images/projects/project1.jpg",
    github: "https://github.com/mocitaz/TraKerja",
    demo: "https://trakerja.web.id",
    featured: true,
  },
  {
    title: "Influencer Recommendation Engine & Profile Scraper",
    description:
      "Developed various intelligent systems including an Influencer Recommendation Engine to improve search accuracy for 'Kampaiyn' and an automated Instagram Profile Scraper using Selenium and BeautifulSoup.",
    technologies: ["Python", "Selenium", "BeautifulSoup", "Machine Learning", "Web Scraping"],
    image: "/images/projects/project2.jpg",
    github: "https://github.com/mocitaz/kampaiyn",
    demo: "https://kampaiyn.com",
    featured: true,
  },
  {
    title: "Mental Health Analysis Deep Learning Model",
    description:
      "Built a deep learning model using TensorFlow and NLP to analyze mental health indicators from multiple data sources as the primary focus of my final thesis.",
    technologies: ["TensorFlow", "Python", "NLP", "Deep Learning", "Data Analysis"],
    image: "/images/projects/project3.jpg",
    github: null,
    demo: null,
    featured: false,
  },
  {
    title: "Market-Ready Web Platform",
    description:
      "Led the end-to-end development of a market-ready web platform for a freelance client using Laravel, managing the full project lifecycle from client communication to final deployment.",
    technologies: ["Laravel", "PHP", "Full-stack Development", "Project Management"],
    image: "/images/projects/project4.jpg",
    github: "https://github.com/mocitaz/djokihubv2",
    demo: "https://djokihub.id",
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="projects"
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
                  <span className="text-gradient">Featured Projects</span>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ delay: 0.2 + index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{ 
                  scale: 1.02,
                  y: -8,
                }}
                className={cn(
                  "glass-dark rounded-xl overflow-hidden shadow-xl group cursor-pointer transform-gpu transition-all duration-300 relative",
                  project.featured && "md:col-span-2"
                )}
                style={{ 
                  perspective: "1000px",
                  transformStyle: "preserve-3d"
                }}
              >
                {/* Animated gradient background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    backgroundPosition: hoveredIndex === index ? ["0% 0%", "100% 100%"] : "0% 0%",
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
                
                {/* Shine effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none z-10"
                />
                
                {/* Glowing border on hover */}
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  animate={{
                    boxShadow: hoveredIndex === index 
                      ? "0 0 30px rgba(20, 184, 166, 0.3), inset 0 0 30px rgba(20, 184, 166, 0.05)"
                      : "0 0 0px rgba(20, 184, 166, 0)",
                  }}
                  transition={{ duration: 0.3 }}
                />
                {/* Project Image with enhanced effects */}
                <motion.div 
                  className="relative h-64 bg-gradient-to-br from-primary-600/20 to-cyan-600/20 overflow-hidden"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {project.image ? (
                    <>
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        animate={{
                          scale: hoveredIndex === index ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                      {/* Animated overlay gradient */}
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: "linear-gradient(135deg, rgba(20,184,166,0.3) 0%, rgba(6,182,212,0.3) 100%)",
                        }}
                        animate={{
                          opacity: hoveredIndex === index ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                      {/* Animated mesh pattern overlay */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-10"
                        style={{
                          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.5) 2px, rgba(255,255,255,0.5) 4px)`,
                        }}
                        animate={{
                          backgroundPosition: hoveredIndex === index ? ["0px 0px", "0px 100px"] : "0px 0px",
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-dark-200/50 flex items-center justify-center">
                        <motion.div
                          animate={{
                            rotate: hoveredIndex === index ? 360 : 0,
                          }}
                          transition={{ duration: 2, ease: "linear", repeat: hoveredIndex === index ? Infinity : 0 }}
                        >
                          <Code2 className="w-20 h-20 text-primary-400/30" />
                        </motion.div>
                      </div>
                    </>
                  )}
                  {project.demo && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center bg-dark-300/80 backdrop-blur-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ scale: 0.8, y: 20 }}
                        animate={{ 
                          scale: hoveredIndex === index ? 1 : 0.8,
                          y: hoveredIndex === index ? 0 : 20,
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="glass px-6 py-3 rounded-lg font-mono text-sm font-semibold text-white flex items-center space-x-2 border border-primary-400/30 shadow-lg shadow-primary-500/20"
                      >
                        <Eye className="w-5 h-5" />
                        <span>View Live</span>
                      </motion.a>
                    </motion.div>
                  )}
                </motion.div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-primary-400 font-mono">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-xs font-mono border border-primary-500/50">
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="text-gray-400 mb-4 leading-relaxed relative z-10">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={
                          isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
                        }
                        transition={{ delay: 0.3 + index * 0.1 + techIndex * 0.05 }}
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

                  <div className="flex items-center space-x-4">
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center space-x-2 text-gray-400 hover:text-primary-400 transition-colors font-mono text-sm"
                      >
                        <Github className="w-5 h-5" />
                        <span>Code</span>
                      </motion.a>
                    )}
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors font-mono text-sm"
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Demo</span>
                      </motion.a>
                    )}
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

