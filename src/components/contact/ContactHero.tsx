"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AISphere } from "@/components/contact/AISphere";
import { ParticleWave } from "@/components/ui/ParticleWave";
import type { WavePointer } from "@/components/ui/ParticleWave";

const ease = [0.22, 1, 0.36, 1] as const;
const HEADING = "Let’s talk about your project";
const MESSAGE = "Please fill in the contact form below and we’ll reach you shortly.";

interface ContactHeroProps {
  started: boolean;
  onBegin: () => void;
  /** Fires once the assistant has finished typing */
  onMessageDone: () => void;
}

/* ── Typewriter ───────────────────────────────────── */

const TypedText: React.FC<{
  text: string;
  start: boolean;
  reduce: boolean;
  onDone: () => void;
}> = ({ text, start, reduce, onDone }) => {
  const [count, setCount] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (!start) return;
    if (reduce) {
      setCount(text.length);
      doneRef.current();
      return;
    }
    // Brief pause so the sphere "wakes" before it speaks
    let id = 0;
    const startTimer = window.setTimeout(() => {
      id = window.setInterval(() => {
        setCount((c) => {
          if (c + 1 >= text.length) {
            window.clearInterval(id);
            doneRef.current();
            return text.length;
          }
          return c + 1;
        });
      }, 32);
    }, 600);
    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(id);
    };
  }, [start, reduce, text]);

  return (
    <>
      <span className="sr-only" aria-live="polite">
        {start ? text : ""}
      </span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {start && count < text.length && (
          <span className="ml-0.5 inline-block h-[1em] w-px translate-y-0.5 animate-pulse bg-cyan-300" />
        )}
      </span>
    </>
  );
};

/* ── Hero ─────────────────────────────────────────── */

export const ContactHero: React.FC<ContactHeroProps> = ({ started, onBegin, onMessageDone }) => {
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

  /* ── Scroll parallax (same values as PageHero) ── */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, -150]);

  const words = HEADING.split(" ");

  return (
    <section
      ref={ref}
      className="relative isolate min-h-176 overflow-hidden pb-16 pt-32 sm:min-h-184 sm:pb-12 sm:pt-44"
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
        Hello
      </motion.span>

      {/* Front layer: copy + sphere */}
      <motion.div
        style={reduce ? undefined : { y: headingY, opacity: headingOpacity }}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8"
      >
        {/* Copy */}
        <div className="lg:col-span-6 lg:self-start">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-xs text-neutral-500"
          >
            Contact us
          </motion.p>

          <h1 className="mt-5 max-w-xl text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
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
            Ready to build, automate or scale your software? Tap the sphere and our assistant will
            take you to the enquiry form. No account needed.
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.65 }}
            className="mt-8 text-xs text-neutral-500"
          >
            Prefer a message?{" "}
            <a
              href="https://wa.me/254742644921"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-neutral-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Chat on WhatsApp
            </a>
          </motion.p>
        </div>

        {/* Sphere + assistant message */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="flex flex-col items-center lg:col-span-6"
        >
          <button
            type="button"
            onClick={onBegin}
            disabled={started}
            aria-expanded={started}
            aria-controls="contact-form"
            aria-label={started ? "Assistant is online" : "Tap to start the AI assistant"}
            className="group relative flex flex-col items-center rounded-3xl p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-default"
          >
            <div className="relative h-56 w-56 sm:h-64 sm:w-64">
              <AISphere active={started} className="h-full w-full" />
            </div>

            <span
              className={`mt-4 inline-flex items-center gap-3 rounded-full border py-2 pl-2 pr-5 transition-colors duration-500 ${
                started
                  ? "border-cyan-400/30 bg-cyan-400/5"
                  : "border-white/10 bg-white/3 group-hover:border-white/25"
              }`}
              style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)" }}
            >
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                {!started && !reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-cyan-300/50"
                    animate={{ scale: [1, 1.8], opacity: [0.7, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="text-left">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  AI assistant
                </span>
                <span className="block text-sm text-white">
                  {started ? "Online" : "Tap to begin"}
                </span>
              </span>
            </span>
          </button>

          {/* Message card: space is reserved so nothing jumps when it appears */}
          <motion.div
            initial={false}
            animate={{ opacity: started ? 1 : 0, y: started ? 0 : 12 }}
            transition={{ duration: 0.5, ease }}
            className="mt-6 min-h-28 w-full max-w-sm rounded-2xl border border-white/10 p-5"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.012))",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-500">Edigence assistant</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-200">
              <TypedText text={MESSAGE} start={started} reduce={reduce} onDone={onMessageDone} />
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
