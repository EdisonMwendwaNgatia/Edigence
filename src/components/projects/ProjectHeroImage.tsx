"use client";

import React, { useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface ProjectHeroImageProps {
  src?: string | StaticImageData;
  alt: string;
  initial: string;
}

/** Large case-study image that drifts inside its frame as you scroll. */
export const ProjectHeroImage: React.FC<ProjectHeroImageProps> = ({ src, alt, initial }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  // Settles from slightly zoomed-in as the frame scrolls into view
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.12, 1]);

  return (
    <div
      ref={ref}
      className="relative h-72 overflow-hidden rounded-3xl border border-white/8 bg-[#0b0b0c] sm:h-120 lg:h-144"
    >
      <motion.div
        style={reduce ? { y: 0, scale: 1 } : { y, scale }}
        className="absolute inset-x-0 -top-[12%] h-[124%]"
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              background:
                "radial-gradient(90% 70% at 80% 10%, rgba(255,255,255,0.1), transparent 60%), linear-gradient(180deg, #101113, #08080a)",
            }}
          >
            <div
              className="flex h-40 w-40 rotate-12 items-center justify-center rounded-4xl border border-white/10 sm:h-52 sm:w-52"
              style={{
                background:
                  "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.22), rgba(255,255,255,0) 40%), linear-gradient(145deg, #2a2d33, #0c0d10 65%, #050506)",
                boxShadow: "inset 0 0 30px rgba(255,255,255,0.05)",
              }}
            >
              <span className="-rotate-12 text-7xl font-light text-white/85 sm:text-8xl">
                {initial}
              </span>
            </div>
          </div>
        )}
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
    </div>
  );
};
