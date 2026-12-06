"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { HeroCubes } from "@/components/home/HeroCubes";
import { TrustedBy } from "@/components/home/TrustedBy";
import { ParticleWave } from "@/components/ui/ParticleWave";
import type { WavePointer } from "@/components/ui/ParticleWave";

export const Hero: React.FC = () => {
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

  return (
    <section className="relative isolate overflow-hidden bg-[#070707] pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      {/* Ambient light: faint grey wash from the upper right, soft vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 82% 28%, rgba(255,255,255,0.07), transparent 70%), radial-gradient(ellipse 50% 40% at 12% 0%, rgba(255,255,255,0.03), transparent 70%)",
        }}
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

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
          {/* ── Left: copy ───────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-left lg:col-span-7"
          >
            {/* Announcement pill with a thin gradient border */}
            <Link
              href="/services"
              className="group mb-5 inline-flex rounded-full bg-linear-to-r from-cyan-500/60 via-indigo-500/40 to-rose-500/50 p-px"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#070707] px-4 py-1.5 text-[11px] text-neutral-300 transition-colors group-hover:text-white sm:text-xs">
                Now building M-Pesa and eTIMS-ready POS systems
              </span>
            </Link>

            <h1 className="max-w-2xl text-4xl font-light leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
              We build software that moves Kenyan businesses forward
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              From web apps and M-Pesa e-commerce stores to custom POS automation
              and cloud systems. Engineered for how Kenyan businesses actually
              sell, get paid and grow.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Link
                href="/contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:justify-start"
              >
                Chat with us on WhatsApp
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>

          {/* ── Right: 3D object ─────────────────────── */}
          <div className="lg:col-span-5">
            <HeroCubes />
          </div>
        </div>
      </div>

      <TrustedBy />
    </section>
  );
};
