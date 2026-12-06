"use client";

import React, { Children, useRef } from "react";
import {
  motion,
  MotionValue,
  cubicBezier,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

// Ease-out: fast start, soft landing. Applied separately to enter and exit
// so the disband starts just as punchy as the entrance does.
const easeOut = cubicBezier(0.22, 1, 0.36, 1);

interface TileProps {
  progress: MotionValue<number>;
  index: number;
  className?: string;
  children: React.ReactNode;
}

const Tile: React.FC<TileProps> = ({ progress, index, className, children }) => {
  const reduce = useReducedMotion();

  // 0 = top-left, 1 = top-right, 2 = bottom-left, 3 = bottom-right
  const dx = index % 2 === 0 ? -1 : 1;
  const dy = Math.floor(index / 2) % 2 === 0 ? -1 : 1;

  // progress: 0 = scattered, 1 = interlocked (already eased, so these are linear)
  const x = useTransform(progress, [0, 1], [`${dx * 60}%`, "0%"]);
  const y = useTransform(progress, [0, 1], [`${dy * 45}%`, "0%"]);
  const rotate = useTransform(progress, [0, 1], [dx * dy * 5, 0]);
  const scale = useTransform(progress, [0, 1], [0.92, 1]);
  const opacity = useTransform(progress, [0, 0.4], [0, 1]);

  return (
    <motion.li
      className={className}
      style={reduce ? undefined : { x, y, rotate, scale, opacity, willChange: "transform" }}
    >
      {children}
    </motion.li>
  );
};

interface ConvergeGridProps {
  children: React.ReactNode;
  className?: string;
  tileClassName?: string;
}

export const ConvergeGrid: React.FC<ConvergeGridProps> = ({
  children,
  className,
  tileClassName,
}) => {
  const ref = useRef<HTMLUListElement>(null);

  // ENTER: 0 when the grid's top reaches the bottom of the viewport,
  //        1 when its top is 30% down the viewport (fully interlocked)
  const { scrollYProgress: enter } = useScroll({
    target: ref,
    offset: ["start end", "start 0.3"],
  });

  // EXIT: 0 when the grid's bottom is 90% down the viewport,
  //       1 when its bottom reaches 45% down (fully disbanded, still on screen)
  const { scrollYProgress: exit } = useScroll({
    target: ref,
    offset: ["end 0.9", "end 0.45"],
  });

  // Enter eases out on its way up; exit eases out on its way down.
  // min() guarantees the two never fight if the grid is short.
  const raw = useTransform([enter, exit], ([e, x]: number[]) =>
    Math.min(easeOut(e), 1 - easeOut(x))
  );

  // Snappier spring so the scatter keeps up with the scroll
  const progress = useSpring(raw, {
    stiffness: 170,
    damping: 26,
    mass: 0.4,
    restDelta: 0.001,
  });

  return (
    <ul ref={ref} className={className}>
      {Children.map(children, (child, i) => (
        <Tile progress={progress} index={i} className={tileClassName}>
          {child}
        </Tile>
      ))}
    </ul>
  );
};
