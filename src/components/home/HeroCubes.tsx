"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Glossy black cube cluster built with pure CSS 3D transforms
 * (no image assets, no WebGL). Mirrors the 3D hero object in the inspiration.
 */

type CubeSpec = {
  x: number;
  y: number;
  z: number;
  size: number;
  rx: number;
  ry: number;
  rz: number;
  floatY: number;
  duration: number;
  delay: number;
};

const CUBES: CubeSpec[] = [
  { x: 0, y: -10, z: 0, size: 120, rx: 28, ry: 38, rz: 8, floatY: 10, duration: 7, delay: 0 },
  { x: -120, y: 30, z: 40, size: 96, rx: -20, ry: 28, rz: -10, floatY: 8, duration: 8, delay: 0.6 },
  { x: 110, y: 45, z: -30, size: 104, rx: 34, ry: -24, rz: 14, floatY: 12, duration: 9, delay: 1.1 },
  { x: -30, y: -125, z: -40, size: 88, rx: 14, ry: 52, rz: -18, floatY: 9, duration: 7.5, delay: 0.3 },
  { x: 95, y: -105, z: 20, size: 72, rx: -30, ry: 18, rz: 22, floatY: 7, duration: 8.5, delay: 1.4 },
  { x: -85, y: -85, z: -70, size: 76, rx: 40, ry: -40, rz: 6, floatY: 11, duration: 9.5, delay: 0.9 },
  { x: -10, y: 130, z: 30, size: 100, rx: -14, ry: 30, rz: -26, floatY: 9, duration: 8, delay: 0.2 },
  { x: 40, y: 120, z: -60, size: 70, rx: 22, ry: -48, rz: 10, floatY: 8, duration: 7, delay: 1.7 },
  { x: -150, y: 140, z: -10, size: 62, rx: 38, ry: 22, rz: -8, floatY: 6, duration: 9, delay: 1.0 },
];

// Each face gets its own gradient so the cube reads as polished black glass.
const FACE_STYLES: Record<string, React.CSSProperties> = {
  front: {
    background:
      "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 38%), linear-gradient(145deg, #2a2d33 0%, #0c0d10 60%, #050506 100%)",
  },
  back: { background: "linear-gradient(145deg, #121316, #040405)" },
  right: {
    background:
      "linear-gradient(160deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 30%), linear-gradient(200deg, #16181c 0%, #050506 100%)",
  },
  left: {
    background:
      "linear-gradient(120deg, rgba(34,211,238,0.12) 0%, rgba(255,255,255,0) 35%), linear-gradient(160deg, #1b1d22 0%, #08090b 100%)",
  },
  top: {
    background:
      "radial-gradient(100% 100% at 50% 0%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 60%), linear-gradient(180deg, #3b3f47 0%, #14161a 100%)",
  },
  bottom: { background: "linear-gradient(180deg, #08090b, #000)" },
};

const Cube: React.FC<{ size: number }> = ({ size }) => {
  const h = size / 2;
  const faces: Array<[keyof typeof FACE_STYLES, string]> = [
    ["front", `translateZ(${h}px)`],
    ["back", `rotateY(180deg) translateZ(${h}px)`],
    ["right", `rotateY(90deg) translateZ(${h}px)`],
    ["left", `rotateY(-90deg) translateZ(${h}px)`],
    ["top", `rotateX(90deg) translateZ(${h}px)`],
    ["bottom", `rotateX(-90deg) translateZ(${h}px)`],
  ];

  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        transformStyle: "preserve-3d",
      }}
    >
      {faces.map(([name, transform]) => (
        <div
          key={name}
          style={{
            ...FACE_STYLES[name],
            position: "absolute",
            inset: 0,
            transform,
            borderRadius: size * 0.06,
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "inset 0 0 18px rgba(255,255,255,0.04)",
            backfaceVisibility: "hidden",
          }}
        />
      ))}
    </div>
  );
};

export const HeroCubes: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-80 w-full max-w-[26rem] items-center justify-center sm:h-105 lg:h-130 lg:max-w-none"
    >
      {/* Soft light behind the object */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/6 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-[40%] -translate-y-[60%] rounded-full bg-cyan-400/10 blur-3xl" />

      {/* Floor shadow */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 h-8 w-64 -translate-x-1/2 rounded-full bg-black/80 blur-2xl sm:bottom-10 sm:w-80" />

      <div
        className="origin-center scale-[0.62] sm:scale-[0.8] lg:scale-100"
        style={{ perspective: 1400 }}
      >
        <motion.div
          style={{
            width: 0,
            height: 0,
            position: "relative",
            transformStyle: "preserve-3d",
          }}
          initial={{ opacity: 0, rotateY: -50, rotateX: 18, scale: 0.9 }}
          animate={
            reduce
              ? { opacity: 1, rotateY: -14, rotateX: 10, scale: 1 }
              : { opacity: 1, rotateY: [-18, 18, -18], rotateX: [10, -4, 10], scale: 1 }
          }
          transition={
            reduce
              ? { duration: 0.6 }
              : {
                  opacity: { duration: 0.9 },
                  scale: { duration: 0.9 },
                  rotateY: { duration: 22, repeat: Infinity, ease: "easeInOut" },
                  rotateX: { duration: 26, repeat: Infinity, ease: "easeInOut" },
                }
          }
        >
          {CUBES.map((c, i) => (
            <motion.div
              key={i}
              style={{
                position: "absolute",
                left: c.x - c.size / 2,
                top: c.y - c.size / 2,
                transformStyle: "preserve-3d",
              }}
              animate={reduce ? undefined : { y: [0, -c.floatY, 0] }}
              transition={{
                duration: c.duration,
                delay: c.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translateZ(${c.z}px) rotateX(${c.rx}deg) rotateY(${c.ry}deg) rotateZ(${c.rz}deg)`,
                }}
              >
                <Cube size={c.size} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
