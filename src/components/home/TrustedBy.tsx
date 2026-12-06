"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import {
  FaGoogle,
  FaMicrosoft,
  FaPaypal,
  FaStripe,
  FaAws,
  FaWhatsapp,
  FaGithub,
} from "react-icons/fa6";
import { SiVercel } from "react-icons/si";

interface Brand {
  name: string;
  icon: React.ElementType;
}

const BRANDS: Brand[] = [
  { name: "Google", icon: FaGoogle },
  { name: "Microsoft", icon: FaMicrosoft },
  { name: "PayPal", icon: FaPaypal },
  { name: "Stripe", icon: FaStripe },
  { name: "AWS", icon: FaAws },
  { name: "WhatsApp", icon: FaWhatsapp },
  { name: "GitHub", icon: FaGithub },
  { name: "Vercel", icon: SiVercel },
];

// Repeated so one group is always wider than the screen.
// Two identical groups sit side by side; the track slides one group's width
// and loops, so the join is never visible.
const GROUP = [...BRANDS, ...BRANDS];

const Group: React.FC<{ hidden?: boolean }> = ({ hidden }) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
    {GROUP.map(({ name, icon: Icon }, i) => (
      <li key={`${name}-${i}`} className="mr-12 sm:mr-16">
        <div className="group/logo flex cursor-default items-center gap-3 text-neutral-600 transition-colors duration-300 hover:text-white">
          <Icon
            className="h-6 w-6 shrink-0 transition-all duration-300 group-hover/logo:text-cyan-300 group-hover/logo:drop-shadow-[0_0_10px_rgba(34,211,238,0.7)]"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap text-lg font-light tracking-tight sm:text-xl">
            {name}
          </span>
        </div>
      </li>
    ))}
  </ul>
);

export const TrustedBy: React.FC = () => {
  const reduce = !!useReducedMotion();

  return (
    <div className="relative mt-14 sm:mt-20">
      <style>{`
        @keyframes trusted-marquee-ltr {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>

      <p className="text-center text-xs uppercase tracking-[0.2em] text-neutral-500">
        Platforms and technologies we build with
      </p>

      <div
        className="group mt-6 overflow-hidden py-4"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div
          className="flex w-max group-hover:[animation-play-state:paused]"
          style={
            reduce
              ? undefined
              : { animation: "trusted-marquee-ltr 50s linear infinite" }
          }
        >
          <Group />
          <Group hidden />
        </div>
      </div>
    </div>
  );
};
