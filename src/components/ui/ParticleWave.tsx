"use client";

import React, { useEffect, useRef } from "react";

export interface WavePointer {
  x: number;
  y: number;
  /** true right after the cursor enters, so the wave snaps there instead of sliding in */
  snap: boolean;
}

interface ParticleWaveProps {
  pointer: React.MutableRefObject<WavePointer>;
  active: boolean;
  className?: string;
  /** "neutral" = grey only (cards). "accent" = grey centre, muted accent on the outer ring (footer). */
  tone?: "neutral" | "accent";
  /** Optional external ref so a parent can measure the canvas */
  canvasRef?: React.RefObject<HTMLCanvasElement | null>;
  /** Reach of the cursor ripple, px */
  radius?: number;
  /** Distance between particles, px */
  spacing?: number;
  /** Particles are always visible and rolling; the cursor only adds the ripple on top */
  ambient?: boolean;
}

const DEFAULT_SPACING = 24;
const DEFAULT_RADIUS = 120;

// Muted colours so the field blends into dark surfaces
const GREY = [118, 118, 124];
const ACCENT = [48, 132, 148]; // soft cyan, not bright

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const ParticleWave: React.FC<ParticleWaveProps> = ({
  pointer,
  active,
  className,
  tone = "neutral",
  canvasRef: externalRef,
  radius = DEFAULT_RADIUS,
  spacing = DEFAULT_SPACING,
  ambient = false,
}) => {
  const internalRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = externalRef ?? internalRef;
  const size = useRef({ w: 0, h: 0, dpr: 1 });
  const intensity = useRef(0); // cursor influence: 0 = none, 1 = full
  const smooth = useRef({ x: 0, y: 0 });

  // Keep the canvas sized to its box, sharp on retina screens
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size.current = { w: r.width, h: r.height, dpr };
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [canvasRef]);

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Pause drawing while the canvas is off-screen (matters for a tall footer)
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    let raf = 0;
    let last = performance.now();
    let staticKey = "";
    const accent = tone === "accent";

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Cursor influence eases in and out
      const target = active && !reduced ? 1 : 0;
      intensity.current += (target - intensity.current) * Math.min(1, dt * (active ? 7 : 5));
      const k = intensity.current;

      // Non-ambient fields (cards) stop completely once faded out
      if (!ambient && !active && k < 0.01) {
        intensity.current = 0;
        const { w, h, dpr } = size.current;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        return;
      }

      if (!visible) {
        raf = requestAnimationFrame(frame);
        return;
      }

      const { w, h, dpr } = size.current;

      // Reduced motion: draw one still frame per size, then idle
      if (reduced) {
        const key = `${w}x${h}`;
        if (key === staticKey) {
          raf = requestAnimationFrame(frame);
          return;
        }
        staticKey = key;
      }

      const t = reduced ? 0 : now / 1000;
      // How alive the ambient layer is: always on when ambient, follows the cursor otherwise
      const base = ambient ? 1 : k;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Smooth the cursor so the ripple glides instead of jumping
      const p = pointer.current;
      if (p.snap) {
        smooth.current.x = p.x;
        smooth.current.y = p.y;
        p.snap = false;
      } else {
        const f = Math.min(1, dt * 10);
        smooth.current.x += (p.x - smooth.current.x) * f;
        smooth.current.y += (p.y - smooth.current.y) * f;
      }
      const px = smooth.current.x;
      const py = smooth.current.y;

      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const baseAlpha = ambient ? 0.085 : 0.05;
      const baseSize = ambient ? 0.85 : 0.7;
      const waveLift = ambient ? 4 : 3;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const bx = i * spacing;
          const by = j * spacing;

          // Ambient rolling wave
          const wave =
            Math.sin(bx * 0.02 + by * 0.012 + t * 1.6) * Math.cos(by * 0.025 - t * 1.1);

          const dx = bx - px;
          const dy = by - py;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const u = d / radius; // 0 at the cursor, 1 at the edge of the ripple

          const near = Math.exp(-(d * d) / (2 * (radius * 0.55) ** 2)) * k;
          const ripple =
            Math.sin(d * 0.06 - t * 5) * Math.exp(-(d * d) / (2 * radius * radius)) * k;

          // Size: tiny at the cursor, growing outward to a ring, then back to normal
          const hole = Math.exp(-(d * d) / (2 * (radius * 0.2) ** 2)) * k;
          const bloom = Math.sin(clamp01(u / 1.4) * Math.PI) * k;
          const dotSize =
            baseSize * (1 - hole * 0.65) + bloom * (accent ? 1.5 : 1.2) + Math.abs(ripple) * 0.2;

          const x = bx + (dx / d) * ripple * 4;
          const y = by + wave * waveLift * base + ripple * 9;

          // Colour: grey in the middle, muted accent on the outer ring.
          // Idle particles carry a faint accent tint where the wave crests.
          const ring = accent ? smoothstep(0.25, 0.9, u) * (1 - smoothstep(1.0, 1.9, u)) * k : 0;
          const idleTint = accent && ambient ? Math.max(0, wave) * 0.18 : 0;
          const mix = Math.min(1, ring + idleTint);
          const r = Math.round(GREY[0] + (ACCENT[0] - GREY[0]) * mix);
          const g = Math.round(GREY[1] + (ACCENT[1] - GREY[1]) * mix);
          const b = Math.round(GREY[2] + (ACCENT[2] - GREY[2]) * mix);

          const alpha =
            (baseAlpha + Math.abs(wave) * (ambient ? 0.06 : 0.035)) * base +
            near * 0.1 +
            bloom * 0.14 +
            Math.abs(ripple) * 0.05;

          ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [active, ambient, pointer, canvasRef, tone, radius, spacing]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
};
