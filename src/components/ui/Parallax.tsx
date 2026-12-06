"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  /** Pixels travelled in each direction while the element crosses the screen */
  distance?: number;
}

/**
 * Wraps any block so it drifts against the scroll direction.
 * The scroll target is the static outer div, so the moving inner layer
 * never feeds back into its own progress measurement.
 */
export const Parallax: React.FC<ParallaxProps> = ({ children, className, distance = 50 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reduce ? 0 : y }}>{children}</motion.div>
    </div>
  );
};
