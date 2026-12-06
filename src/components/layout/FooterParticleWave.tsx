"use client";

import React, { useEffect, useRef, useState } from "react";
import { ParticleWave } from "@/components/ui/ParticleWave";
import type { WavePointer } from "@/components/ui/ParticleWave";

export const FooterParticleWave: React.FC = () => {
  const pointer = useRef<WavePointer>({ x: 0, y: 0, snap: true });
  const [active, setActive] = useState(false);
  const activeRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside) {
        pointer.current = {
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          snap: !activeRef.current,
        };
      }

      if (activeRef.current !== inside) {
        activeRef.current = inside;
        setActive(inside);
      }
    };

    const deactivate = () => {
      activeRef.current = false;
      setActive(false);
    };

    window.addEventListener("pointermove", updatePointer);
    document.documentElement.addEventListener("mouseleave", deactivate);
    return () => {
      window.removeEventListener("pointermove", updatePointer);
      document.documentElement.removeEventListener("mouseleave", deactivate);
    };
  }, []);

  return (
    <ParticleWave
      canvasRef={canvasRef}
      pointer={pointer}
      active={active}
      tone="accent"
      ambient
      radius={170}
      spacing={15}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
};
