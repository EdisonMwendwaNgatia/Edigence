"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export interface MantraStep {
  title: string;
  text: string;
  /** Static staircase offset, e.g. "md:mt-12" */
  stagger?: string;
}

const tileStyle: React.CSSProperties = {
  background:
    "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.16), rgba(255,255,255,0) 45%), linear-gradient(145deg, #23262b, #09090a)",
};

const glass: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.012))",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
};

/**
 * Brightness of step `step` (0..2) as the shared progress moves 0 → 1.
 * Step 0 is bright at the start, step 2 at the end.
 */
function useStepOpacity(progress: MotionValue<number>, step: number, min: number) {
  const c = step / 2;
  return useTransform(progress, [c - 0.4, c - 0.1, c + 0.1, c + 0.4], [min, 1, 1, min]);
}

/* ── Heading word ─────────────────────────────────── */

const Word: React.FC<{
  token: string;
  step: number;
  progress: MotionValue<number>;
  reduce: boolean;
}> = ({ token, step, progress, reduce }) => {
  const opacity = useStepOpacity(progress, step, 0.22);
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity }} className="inline-block">
      {token}
    </motion.span>
  );
};

/* ── Card ─────────────────────────────────────────── */

const StepCard: React.FC<{
  step: MantraStep;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
  badgeRef: (el: HTMLDivElement | null) => void;
}> = ({ step, index, progress, reduce, badgeRef }) => {
  const opacity = useStepOpacity(progress, index, 0.4);

  return (
    <motion.div
      style={{ opacity: reduce ? 1 : opacity, ...glass }}
      className={`flex min-h-64 flex-col rounded-3xl border border-white/8 p-7 sm:p-8 ${
        step.stagger ?? ""
      }`}
    >
      <div
        ref={badgeRef}
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 text-lg font-light text-white"
        style={tileStyle}
      >
        {index + 1}
      </div>
      <h3 className="mt-auto pt-10 text-2xl font-light tracking-tight text-white">
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-400">{step.text}</p>
    </motion.div>
  );
};

/* ── One drawn segment of the connector ───────────── */

const Segment: React.FC<{
  d: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
}> = ({ d, progress, range, reduce }) => {
  const pathLength = useTransform(progress, range, [0, 1]);
  return (
    <>
      {/* faint track */}
      <path d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={1} strokeDasharray="3 5" />
      {/* line that draws with scroll */}
      <motion.path
        d={d}
        fill="none"
        stroke="#22d3ee"
        strokeWidth={1.5}
        strokeLinecap="round"
        style={{
          pathLength: reduce ? 1 : pathLength,
          filter: "drop-shadow(0 0 6px rgba(34,211,238,0.55))",
        }}
      />
    </>
  );
};

/* ── Main component ───────────────────────────────── */

interface MantraSequenceProps {
  mantra: string;
  steps: MantraStep[];
}

export const MantraSequence: React.FC<MantraSequenceProps> = ({ mantra, steps }) => {
  const reduce = !!useReducedMotion();
  const outerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [paths, setPaths] = useState<string[]>([]);

  // One progress value drives the heading, the cards and the line
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start 0.4", "end 0.85"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  });

  // Measure the number badges so the line always connects them,
  // whatever the screen size
  useEffect(() => {
    const measure = () => {
      const grid = gridRef.current;
      if (!grid || window.innerWidth < 768) {
        setPaths([]); // cards are stacked on mobile, so no staircase line
        return;
      }
      const g = grid.getBoundingClientRect();
      const pts = badgeRefs.current.map((el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { l: r.left - g.left, r: r.right - g.left, y: r.top - g.top + r.height / 2 };
      });
      if (pts.some((p) => !p)) return;

      const gap = 10;
      const next: string[] = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i]!;
        const b = pts[i + 1]!;
        const x1 = a.r + gap;
        const x2 = b.l - gap;
        const mx = (x1 + x2) / 2;
        next.push(`M ${x1} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}`);
      }
      setPaths(next);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (gridRef.current) ro.observe(gridRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [steps.length]);

  // Split "Build → Automate → Grow" into words and arrows.
  // Each word gets a step index; arrows share the step of the word before them.
  const tokens = mantra
    .split(/\s*(→|->)\s*/)
    .map((t) => t.trim())
    .filter(Boolean);
  let wordCount = -1;
  const headingTokens = tokens.map((token) => {
    const isArrow = token === "→" || token === "->";
    if (!isArrow) wordCount += 1;
    return { token: isArrow ? "→" : token, step: Math.min(Math.max(wordCount, 0), 2) };
  });

  // Draw ranges: line 1 between steps 1 and 2, line 2 between steps 2 and 3
  const ranges: [number, number][] = [
    [0.08, 0.48],
    [0.58, 0.95],
  ];

  return (
    <div ref={outerRef}>
      <h2 className="mt-4 text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
        {headingTokens.map(({ token, step }, i) => (
          <React.Fragment key={i}>
            <Word token={token} step={step} progress={progress} reduce={reduce} />{" "}
          </React.Fragment>
        ))}
      </h2>

      <div
        ref={gridRef}
        className="relative mt-14 grid grid-cols-1 items-start gap-5 sm:mt-16 md:grid-cols-3 md:pb-28 lg:gap-6"
      >
        {steps.map((step, i) => (
          <StepCard
            key={step.title}
            step={step}
            index={i}
            progress={progress}
            reduce={reduce}
            badgeRef={(el) => {
              badgeRefs.current[i] = el;
            }}
          />
        ))}

        {paths.length > 0 && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full overflow-visible md:block"
          >
            {paths.map((d, i) => (
              <Segment
                key={i}
                d={d}
                progress={progress}
                range={ranges[i] ?? [0.5, 1]}
                reduce={reduce}
              />
            ))}
          </svg>
        )}
      </div>
    </div>
  );
};
