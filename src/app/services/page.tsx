import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SOLUTIONS } from "@/data/solutions";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesAccordion } from "@/components/services/ServicesAccordion";
import {
  Globe,
  Layout,
  Smartphone,
  ShoppingCart,
  Cpu,
  Server,
  GraduationCap,
  ShoppingBag,
  Compass,
  Wifi,
  Activity,
  Truck,
  Check,
  ArrowRight,
  Plus,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Technical Capabilities",
  description:
    "Comprehensive software engineering services: Business Websites, Web Applications, Mobile Apps, E-commerce, POS Business Automation, Deployment & Support in Kenya.",
};

const serviceIcons: Record<string, React.ElementType> = {
  Globe,
  Layout,
  Smartphone,
  ShoppingCart,
  Cpu,
  Server,
};

const solutionIcons: Record<string, React.ElementType> = {
  GraduationCap,
  ShoppingBag,
  Compass,
  Wifi,
  Activity,
  Truck,
};

/** Glossy icon tile, the same one used on the Solutions and Projects pages */
const tileStyle: React.CSSProperties = {
  background:
    "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.16), rgba(255,255,255,0) 45%), linear-gradient(145deg, #23262b, #09090a)",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#070707]">
      {/* ── Hero ─────────────────────────────────────── */}
      <ServicesHero serviceCount={SERVICES.length} industryCount={SOLUTIONS.length} />
      {/* ── Services: expandable rows, no JavaScript ─── */}
      <ServicesAccordion />

      {/* ── Industries ───────────────────────────────── */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/8 py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 50% 45% at 10% 100%, rgba(255,255,255,0.05), transparent 70%)",
          }}
        />

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2
              id="industries-heading"
              className="max-w-xl text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Built around how your industry works
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              Our services adapt to the day-to-day needs of businesses across
              Kenya and East Africa.
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((solution, i) => {
              const Icon = solutionIcons[solution.iconName] || GraduationCap;
              return (
                <li
                  key={solution.id}
                  className="group relative flex flex-col bg-[#070707] p-7 transition-colors duration-300 hover:bg-[#0c0c0d] sm:p-8 lg:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 text-white transition-transform duration-500 group-hover:-rotate-6"
                      style={tileStyle}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs tabular-nums text-neutral-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-8 text-xs text-neutral-500">{solution.industry}</p>
                  <h3 className="mt-2 text-xl font-light leading-snug tracking-tight text-white">
                    {solution.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                    {solution.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-6">
                    {solution.keyFeatures.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-neutral-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stretched link: the whole cell is clickable */}
                  <Link
                    href={`/contact?solution=${solution.slug}`}
                    className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm text-neutral-300 transition-colors after:absolute after:inset-0 group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Discuss your needs
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
