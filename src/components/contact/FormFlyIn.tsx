"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const CONTROL = "input:not([type='hidden']), textarea, select, button";

/**
 * Finds one animatable block per field: the largest wrapper around a control
 * that contains no other control (label + input + error text move together).
 */
function collectTargets(root: HTMLElement): HTMLElement[] {
  const set = new Set<HTMLElement>();
  root.querySelectorAll<HTMLElement>(CONTROL).forEach((el) => {
    let node: HTMLElement = el;
    while (
      node.parentElement &&
      node.parentElement !== root &&
      node.parentElement.querySelectorAll(CONTROL).length === 1
    ) {
      node = node.parentElement;
    }
    set.add(node);
  });
  return [...set];
}

interface FormFlyInProps {
  /** Flip to true to start the fly-in */
  play: boolean;
  children: React.ReactNode;
}

export const FormFlyIn: React.FC<FormFlyInProps> = ({ play, children }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();

  // Hide the fields before the first paint so they never flash
  useLayoutEffect(() => {
    if (reduce) return;
    const root = rootRef.current;
    if (!root) return;
    collectTargets(root).forEach((el) => {
      el.style.opacity = "0";
    });
  }, [reduce]);

  useEffect(() => {
    if (!play) return;
    const root = rootRef.current;
    if (!root) return;

    const targets = collectTargets(root);
    if (reduce) {
      targets.forEach((el) => (el.style.opacity = ""));
      return;
    }

    const anims: Animation[] = [];
    targets.forEach((el, i) => {
      // Each field starts somewhere different around the form
      const angle = Math.random() * Math.PI * 2;
      const dist = 360 + Math.random() * 420;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist * 0.8;
      const rot = (Math.random() - 0.5) * 28;

      el.style.opacity = "0";
      const a = el.animate(
        [
          { opacity: 0, transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(0.85)` },
          { opacity: 1, transform: "translate(0, 0) rotate(0deg) scale(1)" },
        ],
        {
          duration: 950,
          delay: i * 130,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        }
      );
      a.onfinish = () => {
        el.style.opacity = "";
        a.cancel();
      };
      anims.push(a);
    });

    return () => {
      anims.forEach((a) => a.cancel());
      targets.forEach((el) => (el.style.opacity = ""));
    };
  }, [play, reduce]);

  return <div ref={rootRef}>{children}</div>;
};
