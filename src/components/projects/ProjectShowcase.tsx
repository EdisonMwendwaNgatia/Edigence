"use client";

import React, { useRef } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion, useSpring } from "framer-motion";
import { ChevronRight, ExternalLink } from "lucide-react";
import { ProjectItem } from "@/data/projects";

type ProjectWithImage = ProjectItem & { image?: string | StaticImageData };

interface ProjectShowcaseProps {
  project: ProjectWithImage;
  index: number;
}

/**
 * One full-width project row with three parallax layers moving at different speeds:
 *  1. the image drifts inside its frame (slowest)
 *  2. the text column rises slightly faster than the page
 *  3. an oversized index number travels fastest, behind the text
 */
export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ project, index }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.35,
  });

  const imageY = useTransform(smoothProgress, [0, 1], ["-8%", "8%"]);
  const textY = useTransform(smoothProgress, [0, 1], [28, -28]);
  const textX = useTransform(smoothProgress, [0, 1], [-20, 20]);
  const numberY = useTransform(smoothProgress, [0, 1], [80, -80]);

  const flip = index % 2 === 1;
  const initial = project.title.trim().charAt(0).toUpperCase();

  return (
      <article
        ref={ref}
        className="relative overflow-x-clip border-t border-white/8 py-12 first:border-t-0 sm:py-16 lg:py-24"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* ── Image frame ─────────────────────────── */}
          <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
            <div className="relative h-80 overflow-hidden rounded-3xl border border-white/8 bg-[#0b0b0c] sm:h-112 lg:h-136">
              <motion.div
                style={{ y: reduce ? 0 : imageY }}
                className="absolute inset-x-0 -top-[12%] h-[124%]"
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 58vw, 100vw"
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
                      className="flex h-36 w-36 rotate-12 items-center justify-center rounded-4xl border border-white/10 sm:h-44 sm:w-44"
                      style={{
                        background:
                          "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.22), rgba(255,255,255,0) 40%), linear-gradient(145deg, #2a2d33, #0c0d10 65%, #050506)",
                        boxShadow: "inset 0 0 30px rgba(255,255,255,0.05)",
                      }}
                    >
                      <span className="-rotate-12 text-6xl font-light text-white/85 sm:text-7xl">
                        {initial}
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Legibility + depth */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/25" />

              <span className="absolute left-4 top-4 rounded-full border border-white/12 bg-black/40 px-3 py-1 text-[11px] text-neutral-200 backdrop-blur">
                {project.category}
              </span>
              {project.isPrototype ? (
                <span className="absolute right-4 top-4 rounded-full border border-white/12 bg-black/40 px-3 py-1 text-[11px] text-neutral-200 backdrop-blur">
                  Prototype
                </span>
              ) : project.yearCompleted ? (
                <span className="absolute right-4 top-4 rounded-full border border-white/12 bg-black/40 px-3 py-1 text-[11px] text-neutral-200 backdrop-blur">
                  {project.yearCompleted}
                </span>
              ) : null}
            </div>
          </div>

          {/* ── Text column ─────────────────────────── */}
          <div className={`relative text-center lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
            <motion.span
              aria-hidden="true"
              style={{ y: reduce ? 0 : numberY }}
              className="pointer-events-none absolute -top-16 right-0 select-none text-[8rem] font-light leading-none tabular-nums text-white/4 lg:-top-24 lg:text-[12rem]"
            >
              {String(index + 1).padStart(2, "0")}
            </motion.span>

            <motion.div style={reduce ? undefined : { x: textX, y: textY }} className="relative flex flex-col items-center">
              <p className="text-xs text-neutral-500">
                {project.client ? project.client : project.category}
              </p>
              <h2 className="mt-3 text-3xl font-light leading-[1.12] tracking-tight text-white sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
                {project.shortDescription}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-1.5">
                {project.tags.slice(0, 4).map((tag, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 text-xs text-neutral-500">
                Starting from
                <span className="mt-0.5 block text-base text-white">{project.startingPrice}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  View case study
                  <ChevronRight className="h-4 w-4" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm text-sm text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Live demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </article>
  );
};
