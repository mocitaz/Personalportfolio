"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Skill {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  level: number;
}

const skills: Skill[] = [
  // Frontend
  { id: "react", name: "React", category: "Frontend", x: 0, y: 0, level: 90 },
  { id: "nextjs", name: "Next.js", category: "Frontend", x: 0, y: 0, level: 85 },
  { id: "typescript", name: "TypeScript", category: "Frontend", x: 0, y: 0, level: 88 },
  { id: "tailwind", name: "Tailwind", category: "Frontend", x: 0, y: 0, level: 92 },
  
  // Backend
  { id: "nodejs", name: "Node.js", category: "Backend", x: 0, y: 0, level: 87 },
  { id: "laravel", name: "Laravel", category: "Backend", x: 0, y: 0, level: 85 },
  { id: "python", name: "Python", category: "Backend", x: 0, y: 0, level: 82 },
  
  // ML/AI
  { id: "tensorflow", name: "TensorFlow", category: "ML/AI", x: 0, y: 0, level: 80 },
  { id: "nlp", name: "NLP", category: "ML/AI", x: 0, y: 0, level: 78 },
  { id: "pandas", name: "Pandas", category: "ML/AI", x: 0, y: 0, level: 85 },
];

const connections = [
  ["react", "nextjs"],
  ["react", "typescript"],
  ["nextjs", "tailwind"],
  ["nodejs", "typescript"],
  ["laravel", "python"],
  ["python", "tensorflow"],
  ["python", "pandas"],
  ["tensorflow", "nlp"],
  ["nodejs", "react"],
];

export default function SkillNetwork() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [mountedSkills, setMountedSkills] = useState<Skill[]>([]);

  useEffect(() => {
    if (!isInView) return;

    // Calculate positions in a network layout
    const calculatePositions = () => {
      const width = 600;
      const height = 400;
      const centerX = width / 2;
      const centerY = height / 2;

      const categories = ["Frontend", "Backend", "ML/AI"];
      const categoryAngles = { Frontend: -Math.PI / 2, Backend: Math.PI / 6, "ML/AI": (5 * Math.PI) / 6 };
      const radius = 150;

      return skills.map((skill, index) => {
        const categorySkills = skills.filter((s) => s.category === skill.category);
        const categoryIndex = categorySkills.findIndex((s) => s.id === skill.id);
        const angle = categoryAngles[skill.category as keyof typeof categoryAngles] + (categoryIndex * 0.3);
        
        return {
          ...skill,
          x: centerX + Math.cos(angle) * radius + (Math.random() - 0.5) * 50,
          y: centerY + Math.sin(angle) * radius + (Math.random() - 0.5) * 50,
        };
      });
    };

    setMountedSkills(calculatePositions());
  }, [isInView]);

  return (
    <div
      ref={ref}
      className="relative w-full h-[500px] flex items-center justify-center"
    >
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 400">
        {/* Connection Lines */}
        {isInView &&
          connections.map((conn, index) => {
            const from = mountedSkills.find((s) => s.id === conn[0]);
            const to = mountedSkills.find((s) => s.id === conn[1]);
            
            if (!from || !to) return null;

            return (
              <motion.line
                key={index}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="rgba(20, 184, 166, 0.3)"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: index * 0.1 }}
              />
            );
          })}

        {/* Skill Nodes */}
        {mountedSkills.map((skill, index) => (
          <g key={skill.id}>
            <motion.circle
              cx={skill.x}
              cy={skill.y}
              r={hoveredSkill === skill.id ? 25 : 20}
              fill={
                skill.category === "Frontend"
                  ? "rgba(59, 130, 246, 0.8)"
                  : skill.category === "Backend"
                  ? "rgba(34, 197, 94, 0.8)"
                  : "rgba(168, 85, 247, 0.8)"
              }
              stroke="rgba(20, 184, 166, 0.6)"
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              className="cursor-pointer"
            />
            <motion.text
              x={skill.x}
              y={skill.y + 5}
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontFamily="monospace"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: hoveredSkill === skill.id ? 1 : 0.7 }}
              transition={{ duration: 0.2 }}
            >
              {skill.name}
            </motion.text>
          </g>
        ))}
      </svg>

      {/* Skill Info Tooltip */}
      {hoveredSkill && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 glass px-6 py-3 rounded-lg"
        >
          {(() => {
            const skill = mountedSkills.find((s) => s.id === hoveredSkill);
            if (!skill) return null;
            return (
              <div className="text-center">
                <div className="font-mono font-bold text-primary-400 mb-1">
                  {skill.name}
                </div>
                <div className="text-xs text-gray-400 font-mono">
                  {skill.category} • Level: {skill.level}%
                </div>
              </div>
            );
          })()}
        </motion.div>
      )}
    </div>
  );
}

