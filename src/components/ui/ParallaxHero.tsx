"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useSpring } from "framer-motion";

interface ParallaxHeroProps {
  /** Oversized faint word drawn behind the content */
  ghost: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Hero section with two background layers that move at different speeds:
 * a soft light and a huge ghost word. Content passes through untouched.
 */
export const ParallaxHero: React.FC<ParallaxHeroProps> = ({ ghost, className = "", children }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.35,
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const ghostX = useTransform(smoothProgress, [0, 1], [0, -220]);

  return (
    <section ref={ref} className={`relative isolate overflow-x-clip overflow-y-visible ${className}`}>
      <motion.div
        aria-hidden="true"
        style={{ y: reduce ? 0 : glowY }}
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-130 w-130 rounded-full bg-white/6 blur-[120px]"
      />
      <motion.span
        aria-hidden="true"
        style={{ x: reduce ? 0 : ghostX }}
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[8rem] font-light leading-none tracking-tighter text-white/3 sm:text-[18rem]"
      >
        {ghost}
      </motion.span>
      {children}
    </section>
  );
};
