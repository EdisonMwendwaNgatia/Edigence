"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Landing {
  x: number;
  y: number;
  rotate: number;
  fromX: number;
  fromRotate: number;
  fall: number;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

interface DropInProps {
  show: boolean;
  index: number;
  className?: string;
  children: React.ReactNode;
}

export const DropIn: React.FC<DropInProps> = ({ show, index, className, children }) => {
  const reduce = !!useReducedMotion();
  const [landing] = useState<Landing>(() => ({
      x: rand(-14, 14),
      y: rand(-6, 12),
      rotate: rand(-4, 4),
      fromX: rand(-40, 40),
      fromRotate: rand(-18, 18),
      fall: rand(320, 460),
    }));

  if (reduce) return <div className={className}>{children}</div>;

  const delay = index * 0.14;
  const ready = show && landing;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: -380, x: 0, rotate: 0 }}
      animate={
        ready
          ? { opacity: 1, x: landing.x, y: landing.y, rotate: landing.rotate }
          : {
              opacity: 0,
              x: landing.fromX,
              y: -landing.fall,
              rotate: landing.fromRotate,
            }
      }
      transition={
        ready
          ? {
              // Damped springs keep the landing smooth without a sharp bounce.
              y: { type: "spring", stiffness: 85, damping: 25, mass: 1, delay },
              x: { type: "spring", stiffness: 70, damping: 24, mass: 0.8, delay },
              rotate: { type: "spring", stiffness: 55, damping: 22, mass: 0.8, delay },
              opacity: { duration: 0.45, delay },
            }
          : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  );
};
