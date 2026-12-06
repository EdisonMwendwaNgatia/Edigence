"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ParticleWave } from "@/components/ui/ParticleWave";
import type { WavePointer } from "@/components/ui/ParticleWave";

const ease = [0.22, 1, 0.36, 1] as const;

interface PageHeroProps {
  label: string;
  heading: string;
  description: string;
  /** Oversized background word */
  ghost: string;
  /** Optional extra row under the description (pills, stats) */
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  label,
  heading,
  description,
  ghost,
  children,
}) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();

  /* ── Particle field: reacts while the cursor is over the hero ── */
  const pointer = useRef<WavePointer>({ x: 0, y: 0, snap: true });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const r = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;

      if (inside) {
        pointer.current = {
          x: e.clientX - r.left,
          y: e.clientY - r.top,
          snap: !activeRef.current,
        };
      }
      if (activeRef.current !== inside) {
        activeRef.current = inside;
        setActive(inside);
      }
    };
    const off = () => {
      activeRef.current = false;
      setActive(false);
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("mouseleave", off);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", off);
    };
  }, []);

  /* ── Scroll parallax ── */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, -150]);

  const words = heading.split(" ");

  return (
    <section
      ref={ref}
      className="relative isolate min-h-176 overflow-hidden pb-24 pt-32 sm:min-h-184 sm:pb-36 sm:pt-44"
    >
      {/* Back layer: light */}
      <motion.div
        aria-hidden="true"
        style={{ y: reduce ? 0 : glowY }}
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-130 w-130 rounded-full bg-white/6 blur-[120px]"
      />

      {/* Particle field, faded toward the bottom so it melts into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
        }}
      >
        <ParticleWave
          canvasRef={canvasRef}
          pointer={pointer}
          active={active}
          tone="accent"
          ambient
          radius={170}
          spacing={18}
          className="h-full w-full"
        />
      </div>

      {/* Middle layer: oversized word, fastest */}
      <motion.span
        aria-hidden="true"
        style={{ y: reduce ? 0 : ghostY }}
        className="pointer-events-none absolute -bottom-10 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-center text-[9rem] font-light leading-none tracking-tighter text-white/3 sm:-bottom-24 sm:text-[20rem]"
      >
        {ghost}
      </motion.span>

      {/* Front layer: copy */}
      <motion.div
        style={reduce ? undefined : { y: headingY, opacity: headingOpacity }}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-xs text-neutral-500"
        >
          {label}
        </motion.p>

        <h1 className="mt-5 max-w-3xl text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.08 + i * 0.07 }}
              >
                {w}
              </motion.span>
              {i < words.length - 1 && "\u00A0"}
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.5 }}
          className="mt-6 max-w-lg text-sm leading-relaxed text-neutral-400 sm:text-[15px]"
        >
          {description}
        </motion.p>

        {children && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.65 }}
            className="mt-10"
          >
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
