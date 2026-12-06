import React from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { TESTIMONIALS } from "@/data/testimonials";
import { AboutHero } from "@/components/about/AboutHero";
import { ConvergeGrid } from "@/components/ui/ConvergeGrid";
import { MantraSequence } from "@/components/ui/MantraSequence";
import { TestimonialShowcase } from "@/components/ui/TestimonialShowcase";
import { Code2, ShieldCheck, Cpu, Zap, MapPin, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "About Edigence Labs | Software Engineering Company Kenya",
  description:
    "Learn about Edigence Labs — Kenya's premier software engineering agency building web applications, business automation, and enterprise systems.",
};

const VALUES = [
  {
    title: "Engineering rigor over hacks",
    description:
      "We don't hack together slow, insecure page builder sites. We write modular, strongly typed Next.js and TypeScript applications designed for longevity.",
    icon: Code2,
  },
  {
    title: "Deep local infrastructure integration",
    description:
      "Kenyan commerce operates on M-Pesa, SMS alerts, KRA tax compliance, and 3G/4G networks. We engineer every system around these core realities.",
    icon: Zap,
  },
  {
    title: "Transparent and milestone-driven",
    description:
      "No hidden charges, scope creep, or unexplained delays. Every project follows a clear blueprint with defined deliverables and testing checkpoints.",
    icon: ShieldCheck,
  },
  {
    title: "Zero bloat, peak speed",
    description:
      "Sub-second load times and efficient database schemas keep user experience fast and hosting costs predictable.",
    icon: Cpu,
  },
];

const STEPS = [
  {
    title: "Build",
    text: "Create resilient web applications, mobile platforms and digital portals.",
    stagger: "",
  },
  {
    title: "Automate",
    text: "Eliminate repetitive admin work with M-Pesa, eTIMS, POS and SMS integrations.",
    stagger: "md:mt-12",
  },
  {
    title: "Grow",
    text: "Scale operations with dependable hosting and ongoing support.",
    stagger: "md:mt-24",
  },
];

const tileStyle: React.CSSProperties = {
  background:
    "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.16), rgba(255,255,255,0) 45%), linear-gradient(145deg, #23262b, #09090a)",
};

export default function AboutPage() {
  return (
    <div className="bg-[#070707]">
      <AboutHero />

      {/* ── Mission ──────────────────────────────────── */}
      <section className="border-t border-white/8 py-20 sm:py-24 lg:py-32">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs text-neutral-500">Our mission</p>
            <h2 className="mt-4 max-w-md text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl">
              Bridging global technical excellence with East African commercial impact
            </h2>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[13px] text-neutral-300">
                <MapPin className="h-4 w-4 text-neutral-400" strokeWidth={1.5} />
                Westlands, Nairobi
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[13px] text-neutral-300">
                <Check className="h-4 w-4 text-cyan-400" />
                In-house engineering
              </span>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="text-lg font-light leading-relaxed text-neutral-300 sm:text-xl">
              Edigence Labs was founded to eliminate fragile, outdated software
              in East Africa. Far too many businesses settle for bloated
              templates, unreliable payment scripts, or vendors that vanish
              after launch.
            </p>
            <p className="text-base leading-relaxed text-neutral-400">
              We approach software as core business infrastructure. Whether
              automating fee collection for a 3,000-student school, processing
              12,000 monthly ISP M-Pesa renewals, or managing multi-branch
              inventory, our systems are engineered for rock-solid reliability.
            </p>
          </div>
        </div>
      </section>

      {/* ── Mantra: scroll-linked heading + cards + connector line ── */}
      <section className="overflow-hidden border-t border-white/8 pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-1">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-6">
          <p className="text-xs text-neutral-500">Our mantra</p>
          <MantraSequence mantra={COMPANY.mantra} steps={STEPS} />
        </div>
      </section>

      {/* ── Values: tiles fly in from the four corners and lock together ── */}
      <section className="relative isolate overflow-hidden border-t border-white/8 py-20 sm:py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 50% 45% at 90% 100%, rgba(255,255,255,0.05), transparent 70%)",
          }}
        />
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="text-xs text-neutral-500">Our values</p>
              <h2 className="mt-4 max-w-md text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
                What drives our software development
              </h2>
            </div>
          </div>

          <ConvergeGrid
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
            tileClassName="group rounded-3xl border border-white/8 bg-[#070707] p-7 transition-colors duration-300 hover:bg-[#0c0c0d] sm:p-8 lg:p-9"
          >
            {VALUES.map(({ icon: Icon, title, description }) => (
              <React.Fragment key={title}>
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 text-white"
                  style={tileStyle}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-7 text-lg font-light tracking-tight text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">{description}</p>
              </React.Fragment>
            ))}
          </ConvergeGrid>
        </div>
      </section>

      {/* ── Testimonials: quote reveal, spotlight + tilt, sibling dimming ── */}
      <section className="overflow-hidden border-t border-white/8 py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-neutral-500">Client verdict</p>
          <h2 className="mt-4 max-w-xl text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Trusted by business leaders across Kenya
          </h2>

          <TestimonialShowcase items={TESTIMONIALS} />
        </div>
      </section>
    </div>
  );
}
