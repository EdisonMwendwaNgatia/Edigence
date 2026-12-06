"use client";

import React, { useRef } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const Word: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
}> = ({ word, progress, range, reduce }) => {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity }}>{word}</motion.span>
  );
};

export const QuoteReveal: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => {
  const ref = useRef<HTMLQuoteElement>(null);
  const reduce = !!useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });

  const words = text.split(" ");

  return (
    <blockquote ref={ref} className={className}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <Word
            word={w}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            reduce={reduce}
          />{" "}
        </React.Fragment>
      ))}
    </blockquote>
  );
};
