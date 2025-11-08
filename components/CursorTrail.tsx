"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Point {
  x: number;
  y: number;
  id: number;
}

export default function CursorTrail() {
  const [points, setPoints] = useState<Point[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let pointId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      const newPoint: Point = {
        x: e.clientX,
        y: e.clientY,
        id: pointId++,
      };

      setPoints((prev) => [...prev.slice(-10), newPoint]);

      setTimeout(() => {
        setPoints((prev) => prev.filter((p) => p.id !== newPoint.id));
      }, 500);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Cursor Trail */}
      {points.map((point, index) => (
        <motion.div
          key={point.id}
          className="fixed w-2 h-2 bg-primary-400 rounded-full pointer-events-none z-50 mix-blend-difference"
          style={{
            left: point.x,
            top: point.y,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5 }}
        />
      ))}

      {/* Main Cursor */}
      <motion.div
        className="fixed w-4 h-4 border-2 border-primary-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: "translate(-50%, -50%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
    </>
  );
}

