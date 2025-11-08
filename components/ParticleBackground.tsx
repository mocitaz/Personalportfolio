"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Generate particles
    const initialParticles: Particle[] = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
      initialParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    setParticles(initialParticles);

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    let animationFrame: number;
    const animate = () => {
      setParticles((prevParticles) =>
        prevParticles.map((particle) => {
          let newX = particle.x + particle.vx + mousePos.x * 2;
          let newY = particle.y + particle.vy + mousePos.y * 2;

          // Wrap around edges
          if (newX < 0) newX = window.innerWidth;
          if (newX > window.innerWidth) newX = 0;
          if (newY < 0) newY = window.innerHeight;
          if (newY > window.innerHeight) newY = 0;

          return {
            ...particle,
            x: newX,
            y: newY,
          };
        })
      );

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, [mousePos.x, mousePos.y]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden opacity-40">
      {particles.map((particle, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full bg-primary-400 blur-[1px]"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [particle.opacity, particle.opacity * 1.5, particle.opacity],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Connecting lines between nearby particles */}
      {particles.length > 0 && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {particles.slice(0, 50).map((particle, i) => {
            const nearbyParticles = particles
              .slice(i + 1, i + 10)
              .filter((p) => {
                const distance = Math.sqrt(
                  Math.pow(particle.x - p.x, 2) + Math.pow(particle.y - p.y, 2)
                );
                return distance < 150;
              });

            return nearbyParticles.map((p, j) => (
              <line
                key={`${i}-${j}`}
                x1={particle.x}
                y1={particle.y}
                x2={p.x}
                y2={p.y}
                stroke="rgba(20, 184, 166, 0.2)"
                strokeWidth="0.5"
              />
            ));
          })}
        </svg>
      )}
    </div>
  );
}

