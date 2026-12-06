"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { QuoteReveal } from "@/components/ui/QuoteReveal";
import { ParticleWave } from "@/components/ui/ParticleWave";
import type { WavePointer } from "@/components/ui/ParticleWave";

export interface TestimonialItem {
  id: string | number;
  quote: string;
  name: string;
  role: string;
  company: string;
  location: string;
  projectWorkedOn: string;
  /** Optional avatar URL. Falls back to initials. */
  image?: string;
}

type Id = string | number;

const glass: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.012))",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
};

const BORDER_IDLE = "rgba(255,255,255,0.08)";
const BORDER_ACTIVE = "rgba(34,211,238,0.4)";

/* ── Random pile ──────────────────────────────────── */

interface PileSpot {
  x: number;
  y: number;
  rotate: number;
  z: number;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

// Fresh jumble every time: random offsets, tilts and stacking order
const rollPile = (n: number): PileSpot[] => {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map((z) => ({
    x: rand(-70, 70),
    y: rand(-40, 40),
    rotate: rand(-10, 10),
    z: z + 1,
  }));
};

/* ── Avatar ───────────────────────────────────────── */

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const Avatar: React.FC<{ item: TestimonialItem }> = ({ item }) =>
  item.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={item.image}
      alt={item.name}
      className="h-11 w-11 shrink-0 rounded-full border border-white/10 object-cover"
    />
  ) : (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-sm font-light text-white"
      style={{
        background:
          "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.16), rgba(255,255,255,0) 45%), linear-gradient(145deg, #23262b, #09090a)",
      }}
    >
      {initials(item.name)}
    </div>
  );

/* ── Name side: drops in, then sits in a tidy column ─ */

const Drop: React.FC<{ show: boolean; index: number; children: React.ReactNode }> = ({
  show,
  index,
  children,
}) => {
  const reduce = !!useReducedMotion();
  if (reduce) return <div>{children}</div>;

  const tilt = index % 2 === 0 ? -8 : 8;
  const delay = index * 0.12;

  return (
    <motion.div
      initial={{ opacity: 0, y: -320, rotate: tilt }}
      animate={
        show
          ? { opacity: 1, y: 0, rotate: 0 }
          : { opacity: 0, y: -320, rotate: tilt }
      }
      transition={
        show
          ? {
              y: { type: "spring", stiffness: 170, damping: 14, mass: 1, delay },
              rotate: { type: "spring", stiffness: 110, damping: 12, delay },
              opacity: { duration: 0.2, delay },
            }
          : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  );
};

interface NameRowProps {
  item: TestimonialItem;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}

const NameRow: React.FC<NameRowProps> = ({ item, selected, dimmed, onSelect, onHover }) => (
  <motion.button
    type="button"
    aria-pressed={selected}
    onClick={onSelect}
    onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
    onPointerLeave={() => onHover(false)}
    animate={{
      opacity: dimmed ? 0.5 : 1,
      borderColor: selected ? BORDER_ACTIVE : BORDER_IDLE,
    }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    style={glass}
    className="flex w-full items-center gap-3 rounded-2xl border p-3 text-left"
  >
    <Avatar item={item} />
    <div className="min-w-0">
      <p className="truncate text-sm text-white">{item.name}</p>
      <p className="mt-0.5 truncate text-xs text-neutral-400">{item.role}</p>
    </div>
  </motion.button>
);

/* ── Testimonial side: pile, or one big highlighted card ─ */

interface StageCardProps {
  item: TestimonialItem;
  index: number;
  spot: PileSpot | null;
  inView: boolean;
  introDone: boolean;
  selectedId: Id | null;
  hoveredId: Id | null;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}

const StageCard: React.FC<StageCardProps> = ({
  item,
  index,
  spot,
  inView,
  introDone,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}) => {
  const reduce = !!useReducedMotion();
  const [waveOn, setWaveOn] = useState(false);
  const pointer = useRef<WavePointer>({ x: 0, y: 0, snap: true });

  const isSelected = selectedId === item.id;
  const someSelected = selectedId !== null;
  const live = inView && !!spot;

  const PILE = { width: "70%", height: "62%" };
  const FULL = { width: "100%", height: "100%" };

  let target;
  if (!live) {
    // Waiting above the stage, hidden
    target = { opacity: 0, x: 0, y: reduce ? 0 : -420, rotate: 0, borderColor: BORDER_IDLE, ...PILE };
  } else if (isSelected) {
    // Takes the whole panel
    target = { opacity: 1, x: 0, y: 0, rotate: 0, borderColor: BORDER_ACTIVE, ...FULL };
  } else if (someSelected) {
    // Slides out to the right
    target = {
      opacity: 0,
      x: 720,
      y: spot.y * 0.5,
      rotate: reduce ? 0 : spot.rotate + 6,
      borderColor: BORDER_IDLE,
      ...PILE,
    };
  } else {
    // Jumbled in the pile
    target = {
      opacity: 1,
      x: spot.x,
      y: spot.y,
      rotate: reduce ? 0 : spot.rotate,
      borderColor: BORDER_IDLE,
      ...PILE,
    };
  }

  const transition = reduce
    ? { duration: 0.25 }
    : !introDone
    ? { type: "spring" as const, stiffness: 150, damping: 13, mass: 1.1, delay: 0.35 + index * 0.1 }
    : { type: "spring" as const, stiffness: 130, damping: 20, mass: 0.9 };

  const zIndex = isSelected
    ? 100
    : hoveredId === item.id && !someSelected
    ? 60
    : spot?.z ?? 0;

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current.x = e.clientX - r.left;
    pointer.current.y = e.clientY - r.top;
  };

  const handleEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top, snap: true };
    setWaveOn(true);
    onHover(true);
  };

  const handleLeave = () => {
    setWaveOn(false);
    onHover(false);
  };

  const interactive = live && !(someSelected && !isSelected);

  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ zIndex }}
    >
      <motion.figure
        initial={false}
        animate={target}
        transition={transition}
        whileHover={!someSelected && !reduce ? { scale: 1.03 } : undefined}
        onClick={!someSelected ? onSelect : undefined}
        onPointerEnter={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ ...glass, background: "#0a0a0b", pointerEvents: interactive ? "auto" : "none" }}
        className={`relative overflow-hidden rounded-2xl border p-5 sm:p-6 ${
          someSelected ? "" : "cursor-pointer"
        }`}
      >
        {/* Frosted layer so stacked cards stay readable */}
        <div aria-hidden="true" className="absolute inset-0" style={glass} />

        <ParticleWave
          pointer={pointer}
          active={waveOn && !reduce && interactive}
          className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl"
        />

        <div className="relative flex h-full flex-col">
          <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            Client testimonial
          </p>

          <div className="min-h-0 flex-1 overflow-hidden pb-4">
            <QuoteReveal
              text={`“${item.quote}”`}
              className={`mt-3 font-light leading-relaxed text-white ${
                isSelected ? "text-base sm:text-lg" : "text-sm sm:text-[15px]"
              }`}
            />
          </div>

          <figcaption className="flex items-end justify-between gap-3 border-t border-white/8 pt-4">
            <div>
              <p className="text-sm text-white">{item.name}</p>
              <p className="mt-0.5 text-xs text-neutral-400">
                {item.role}, {item.company}
              </p>
              {item.location && <p className="mt-0.5 text-xs text-neutral-600">{item.location}</p>}
            </div>
            <span className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-[11px] text-neutral-400">
              {item.projectWorkedOn}
            </span>
          </figcaption>
        </div>
      </motion.figure>
    </div>
  );
};

/* ── The showcase: owns selection and the pile ────── */

export const TestimonialShowcase: React.FC<{ items: TestimonialItem[] }> = ({ items }) => {
  const [selectedId, setSelectedId] = useState<Id | null>(null);
  const [hoveredNameId, setHoveredNameId] = useState<Id | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<Id | null>(null);
  const [pile, setPile] = useState<PileSpot[] | null>(null);
  const [introDone, setIntroDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.2 });

  // Roll the pile after mount (keeps server and client markup identical),
  // and re-roll every time the selection is cleared so the jumble is always new
  useEffect(() => {
    if (selectedId === null) setPile(rollPile(items.length));
  }, [selectedId, items.length]);

  // After the first drop finishes, switch to the calmer select/deselect motion
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setIntroDone(true), 1800);
    return () => clearTimeout(t);
  }, [inView]);

  // Escape clears the selection
  useEffect(() => {
    if (selectedId === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  const toggle = (id: Id) => setSelectedId((cur) => (cur === id ? null : id));

  return (
    <div
      ref={rootRef}
      className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-12 lg:gap-8"
    >
      {/* Names */}
      <div className="flex flex-col gap-3 lg:col-span-4">
        {items.map((t, i) => (
          <Drop key={t.id} show={inView} index={i}>
            <NameRow
              item={t}
              selected={selectedId === t.id}
              dimmed={hoveredNameId !== null && hoveredNameId !== t.id && selectedId !== t.id}
              onSelect={() => toggle(t.id)}
              onHover={(h) => setHoveredNameId(h ? t.id : null)}
            />
          </Drop>
        ))}
      </div>

      {/* Stage */}
      <div className="relative h-[440px] lg:col-span-8 lg:h-[480px]">
        {items.map((t, i) => (
          <StageCard
            key={t.id}
            item={t}
            index={i}
            spot={pile?.[i] ?? null}
            inView={inView}
            introDone={introDone}
            selectedId={selectedId}
            hoveredId={hoveredCardId}
            onSelect={() => toggle(t.id)}
            onHover={(h) => setHoveredCardId(h ? t.id : null)}
          />
        ))}

        <motion.p
          aria-hidden="true"
          initial={false}
          animate={{ opacity: inView && selectedId === null && introDone ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs text-neutral-600"
        >
          Pick a client to read their testimonial
        </motion.p>
      </div>
    </div>
  );
};
