"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface AISphereProps {
  active: boolean;
  className?: string;
}

const COUNT = 520;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

const GREY = [130, 130, 138];
const ACCENT = [56, 170, 190];

export const AISphere: React.FC<AISphereProps> = ({ active, className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const pointer = useRef({ x: 0, y: 0, inside: false });
  const reduce = !!useReducedMotion();

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Evenly spread points on a sphere (Fibonacci lattice)
    const pts = Array.from({ length: COUNT }, (_, i) => {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = GOLDEN * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });

    let w = 0;
    let h = 0;
    let dpr = 1;
    let energy = 0; // 0 = idle, 1 = awake
    let rotY = 0;
    let offX = 0;
    let offY = 0;
    let raf = 0;
    let last = performance.now();
    let visible = true;

    const draw = (t: number, dt: number) => {
      energy += ((activeRef.current ? 1 : 0) - energy) * Math.min(1, dt * 3);
      rotY += dt * (0.22 + energy * 0.8);

      const p = pointer.current;
      const tx = p.inside ? (p.y / h - 0.5) * 0.7 : 0;
      const ty = p.inside ? (p.x / w - 0.5) * 0.9 : 0;
      offX += (tx - offX) * Math.min(1, dt * 4);
      offY += (ty - offY) * Math.min(1, dt * 4);

      const ay = rotY + offY;
      const ax = 0.35 + offX;
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.36;
      const fov = R * 3.2;

            // Soft core glow: always fades to zero before the canvas edge,
      // so it can never be clipped into a visible square
      const glowR = Math.min(w, h) * 0.5;
      const glowA = 0.06 + energy * 0.12;
      const ac = `${ACCENT[0]},${ACCENT[1]},${ACCENT[2]}`;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      g.addColorStop(0, `rgba(${ac},${glowA})`);
      g.addColorStop(0.35, `rgba(${ac},${(glowA * 0.55).toFixed(4)})`);
      g.addColorStop(0.7, `rgba(${ac},${(glowA * 0.14).toFixed(4)})`);
      g.addColorStop(1, `rgba(${ac},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(cx - glowR, cy - glowR, glowR * 2, glowR * 2);

      for (let i = 0; i < pts.length; i++) {
        const q = pts[i];

        // Rotate around Y, then X
        const x = q.x * cosY + q.z * sinY;
        const z1 = -q.x * sinY + q.z * cosY;
        const y2 = q.y * cosX - z1 * sinX;
        const z2 = q.y * sinX + z1 * cosX;

        // Surface pulse, stronger when awake
        const bump =
          1 + (0.02 + energy * 0.06) * Math.sin(t * (1.6 + energy * 3.4) + q.x * 5 + q.y * 4 + q.z * 3);

        const scale = fov / (fov - z2 * R);
        let sx = cx + x * R * bump * scale;
        let sy = cy + y2 * R * bump * scale;

        // Particles near the cursor get pushed away
        if (p.inside) {
          const dx = sx - p.x;
          const dy = sy - p.y;
          const d2 = dx * dx + dy * dy;
          const d = Math.sqrt(d2) || 1;
          const f = Math.exp(-d2 / (2 * 55 * 55)) * 16;
          sx += (dx / d) * f;
          sy += (dy / d) * f;
        }

        const depth = (z2 + 1) / 2; // 1 = facing the viewer
        const mix = Math.min(1, depth * (0.12 + energy * 0.7));
        const r = Math.round(GREY[0] + (ACCENT[0] - GREY[0]) * mix);
        const gg = Math.round(GREY[1] + (ACCENT[1] - GREY[1]) * mix);
        const b = Math.round(GREY[2] + (ACCENT[2] - GREY[2]) * mix);
        const alpha = 0.1 + 0.62 * Math.pow(depth, 1.5) + energy * 0.12 * depth;
        const size = (0.6 + 1.5 * depth) * scale;

        ctx.fillStyle = `rgba(${r},${gg},${b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (reduce) draw(0, 0); // still frame
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top, inside: true };
    };
    const onLeave = () => {
      pointer.current.inside = false;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    if (!reduce) {
      const frame = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (visible) draw(now / 1000, dt);
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
};
