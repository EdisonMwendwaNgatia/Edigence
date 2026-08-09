"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Search, Compass, Code, Rocket, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Discover & Scope",
    icon: Search,
    subtitle: "Understanding business goals & bottlenecks",
    details: [
      "Technical requirement mapping",
      "Process & workflow audit",
      "Database & integration planning",
      "Fixed scope & milestone timeline"
    ],
    gradient: "from-cyan-500 to-blue-500"
  },
  {
    step: "02",
    title: "Design & Architecture",
    icon: Compass,
    subtitle: "Crafting modern, intuitive interfaces",
    details: [
      "High-contrast dark/clean UI design",
      "Mobile-first responsive layouts",
      "System architecture blueprinting",
      "Database schema optimisation"
    ],
    gradient: "from-teal-400 to-cyan-500"
  },
  {
    step: "03",
    title: "Build & Integrate",
    icon: Code,
    subtitle: "Clean code engineering & API connections",
    details: [
      "Next.js 14+ & TypeScript core",
      "Safaricom M-Pesa STK Push integration",
      "KRA eTIMS & SMS gateway setup",
      "Rigorous staging environment testing"
    ],
    gradient: "from-emerald-400 to-teal-500"
  },
  {
    step: "04",
    title: "Launch & Scale",
    icon: Rocket,
    subtitle: "Production deployment & ongoing SLA support",
    details: [
      "Zero-downtime Vercel/Cloud deployment",
      "Staff onboarding & documentation",
      "99.9% uptime SLA monitoring",
      "Continuous optimisation & enhancements"
    ],
    gradient: "from-violet-500 to-purple-500"
  }
];

export const Process: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-slate-900/40 relative overflow-hidden border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="From Concept to High-Performance System"
          highlightText="Concept to High-Performance System"
          description="A transparent, milestone-driven engineering methodology engineered to deliver on time without surprises."
        />

        {/* 
          Mobile: 2-column compact grid
          md: still 2-col to keep cards wide enough
          lg: 4-col
        */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-8">
          {STEPS.map((stepItem, idx) => {
            const Icon = stepItem.icon;
            return (
              <div
                key={idx}
                className="relative bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm flex flex-col hover:border-cyan-500/40 transition-all duration-300 group"
              >
                {/* Header row */}
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-cyan-400/40 group-hover:text-cyan-400 transition-colors leading-none">
                    {stepItem.step}
                  </span>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>

                <h3 className="text-sm sm:text-base lg:text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors leading-tight">
                  {stepItem.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-400 mb-4 sm:mb-6 leading-snug">{stepItem.subtitle}</p>

                {/* Checklist — hidden on very small to avoid overflow */}
                <ul className="hidden sm:block space-y-2 sm:space-y-2.5 pt-3 sm:pt-4 border-t border-slate-800/60 mt-auto">
                  {stepItem.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-[11px] sm:text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
