"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Globe,
  Layout,
  Smartphone,
  ShoppingCart,
  Cpu,
  Server,
  Check,
  ArrowRight,
  Plus,
} from "lucide-react";
import { SERVICES } from "@/data/services";

type Service = (typeof SERVICES)[number];
type Id = Service["id"];

const serviceIcons: Record<string, React.ElementType> = {
  Globe,
  Layout,
  Smartphone,
  ShoppingCart,
  Cpu,
  Server,
};

const tileStyle: React.CSSProperties = {
  background:
    "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.16), rgba(255,255,255,0) 45%), linear-gradient(145deg, #23262b, #09090a)",
};

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ── Animation variants for the opened panel ──────── */

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};
const cardIn: Variants = {
  hidden: { opacity: 0, x: 70, scale: 0.96 },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease,
      delay: 0.2,
      staggerChildren: 0.12,
      delayChildren: 0.55,
    },
  },
};
const block: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const chip: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 320, damping: 20 } },
};

/* ── One service row ──────────────────────────────── */

interface RowProps {
  service: Service;
  index: number;
  open: boolean;
  reduce: boolean;
  onToggle: () => void;
}

const ServiceRow: React.FC<RowProps> = ({ service, index, open, reduce, onToggle }) => {
  const rowRef = useRef<HTMLLIElement>(null);
  const Icon = serviceIcons[service.iconName] || Globe;
  const num = String(index + 1).padStart(2, "0");

  // Parallax: every layer drifts at its own speed while the row crosses the screen
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const numY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const tileY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const ghostY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const leftY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const cardY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  // After opening, bring the row up if its header is hidden or far down
  const prevOpen = useRef(open);
  useEffect(() => {
    if (open && !prevOpen.current) {
      const t = window.setTimeout(
        () => {
          const top = rowRef.current?.getBoundingClientRect().top ?? 0;
          if (top < 72 || top > window.innerHeight * 0.6) {
            rowRef.current?.scrollIntoView({
              behavior: reduce ? "auto" : "smooth",
              block: "start",
            });
          }
        },
        reduce ? 0 : 450
      );
      prevOpen.current = open;
      return () => window.clearTimeout(t);
    }
    prevOpen.current = open;
  }, [open, reduce]);

  return (
    <li ref={rowRef} id={service.slug} className="relative scroll-mt-24 overflow-hidden">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease }}
      >
        {/* Accent line draws across the top of the open row */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: open ? 1 : 0 }}
          transition={{ duration: 0.9, ease }}
          style={{ originX: 0 }}
          className="absolute left-0 top-0 h-px w-full bg-linear-to-r from-cyan-400/60 via-cyan-400/20 to-transparent"
        />

        {/* Ghost numeral, fastest layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 select-none sm:right-8"
        >
          <motion.span
            style={{ y: reduce ? 0 : ghostY }}
            className="block text-[8rem] font-light leading-none tracking-tighter text-white/3 sm:text-[10rem]"
          >
            {num}
          </motion.span>
        </div>

        {/* Header */}
        <button
          type="button"
          id={`${service.slug}-trigger`}
          aria-expanded={open}
          aria-controls={`${service.slug}-panel`}
          onClick={onToggle}
          className="relative z-10 flex w-full cursor-pointer items-center gap-4 py-7 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:gap-7 sm:py-9"
        >
          <motion.span
            style={{ y: reduce ? 0 : numY }}
            className={`w-7 shrink-0 text-xs tabular-nums transition-colors duration-500 ${
              open ? "text-cyan-300" : "text-neutral-600"
            }`}
          >
            {num}
          </motion.span>

          <motion.span style={{ y: reduce ? 0 : tileY }} className="hidden sm:block">
            <motion.span
              animate={{ rotate: open ? -8 : 0, scale: open ? 1.08 : 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-500 ${
                open
                  ? "border-cyan-300/40 text-cyan-300 shadow-[0_0_28px_-6px_rgba(34,211,238,0.6)]"
                  : "border-white/10 text-white"
              }`}
              style={tileStyle}
            >
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </motion.span>
          </motion.span>

          <span className="min-w-0 flex-1">
            <motion.span
              animate={{ x: open ? 8 : 0 }}
              transition={{ duration: 0.5, ease }}
              className="block text-2xl font-light tracking-tight text-white sm:text-3xl"
            >
              {service.title}
            </motion.span>
            <AnimatePresence initial={false}>
              {!open && (
                <motion.span
                  key="teaser"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                  className="block overflow-hidden"
                >
                  <span className="mt-2 line-clamp-2 block max-w-xl text-sm leading-relaxed text-neutral-500">
                    {service.fullDescription}
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>

          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.4, ease }}
            className="shrink-0 text-neutral-500"
          >
            <Plus className="h-5 w-5" />
          </motion.span>
        </button>

        {/* Panel */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              id={`${service.slug}-panel`}
              role="region"
              aria-labelledby={`${service.slug}-trigger`}
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.75, ease }}
              className="relative z-10 overflow-hidden"
            >
              <div className="grid grid-cols-1 gap-10 pb-12 pt-6 lg:grid-cols-12 lg:gap-12">
                {/* Left column */}
                <motion.div style={{ y: reduce ? 0 : leftY }} className="lg:col-span-5">
                  <motion.div variants={stack} initial={reduce ? false : "hidden"} animate="show">
                    <motion.p
                      variants={rise}
                      className="max-w-md text-sm leading-relaxed text-neutral-300 sm:text-[15px]"
                    >
                      {service.fullDescription}
                    </motion.p>
                    <motion.p
                      variants={rise}
                      className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500"
                    >
                      Best for {service.targetAudience}
                    </motion.p>
                    <motion.div variants={rise}>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        Request a proposal
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Right card, drifts against the left column */}
                <motion.div style={{ y: reduce ? 0 : cardY }} className="lg:col-span-7">
                  <motion.div
                    variants={cardIn}
                    initial={reduce ? false : "hidden"}
                    animate="show"
                    className="rounded-3xl border border-white/8 bg-white/2 p-6 sm:p-8"
                  >
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <motion.div variants={block}>
                        <h3 className="text-xs text-neutral-500">Where it fits</h3>
                        <ul className="mt-4 divide-y divide-white/8">
                          {service.useCases.map((uc: string, idx: number) => (
                            <motion.li
                              key={idx}
                              variants={rise}
                              className="flex items-start gap-2.5 py-3 text-sm text-neutral-300 first:pt-0 last:pb-0"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                              <span>{uc}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>

                      <motion.div variants={block}>
                        <h3 className="text-xs text-neutral-500">What you get</h3>
                        <ul className="mt-4 divide-y divide-white/8">
                          {service.deliverables.map((item: string, idx: number) => (
                            <motion.li
                              key={idx}
                              variants={rise}
                              className="py-3 text-sm text-neutral-300 first:pt-0 last:pb-0"
                            >
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>

                    <motion.div variants={block} className="mt-8 border-t border-white/8 pt-6">
                      <h3 className="text-xs text-neutral-500">Built with</h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.techStack.map((tech: string, idx: number) => (
                          <motion.span
                            key={idx}
                            variants={chip}
                            className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-neutral-400"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </li>
  );
};

/* ── The section: heading, container and list ─────── */

export const ServicesAccordion: React.FC = () => {
  const reduce = !!useReducedMotion();
  const [openId, setOpenId] = useState<Id | null>(SERVICES[0]?.id ?? null);

  // Footer and "/services#slug" links open the matching row
  useEffect(() => {
    const sync = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const match = SERVICES.find((s) => s.slug === hash);
      if (match) setOpenId(match.id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-t border-white/8 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="services-heading"
          className="text-3xl font-light tracking-tight text-white sm:text-4xl"
        >
          What we build
        </h2>

        <ul className="mt-10 divide-y divide-white/8 border-y border-white/8 sm:mt-12">
          {SERVICES.map((service, i) => (
            <ServiceRow
              key={service.id}
              service={service}
              index={i}
              open={openId === service.id}
              reduce={reduce}
              onToggle={() => setOpenId((cur) => (cur === service.id ? null : service.id))}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
