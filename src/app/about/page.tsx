import React from "react";
import { COMPANY } from "@/data/company";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Code2, ShieldCheck, Cpu, Zap, MapPin, CheckCircle2, ArrowRight, Quote } from "lucide-react";
import { CTA } from "@/components/home/CTA";

export const metadata = {
  title: "About Edigence Labs | Software Engineering Company Kenya",
  description: "Learn about Edigence Labs — Kenya's premier software engineering agency building web applications, business automation, and enterprise systems."
};

const VALUES = [
  {
    title: "Engineering Rigor Over Hacks",
    description: "We don't hack together slow, insecure page builder sites. We write modular, strongly typed Next.js and TypeScript applications designed for longevity.",
    icon: Code2
  },
  {
    title: "Deep Local Infrastructure Integration",
    description: "Kenyan commerce operates on M-Pesa, SMS alerts, KRA tax compliance, and 3G/4G networks. We engineer every system around these core realities.",
    icon: Zap
  },
  {
    title: "Transparent & Milestone-Driven",
    description: "No hidden charges, scope creep, or unexplained delays. Every project follows a clear blueprint with defined deliverables and testing checkpoints.",
    icon: ShieldCheck
  },
  {
    title: "Zero Bloat & Peak Speed",
    description: "Sub-second load times and efficient database schemas keep user experience fast and hosting costs predictable.",
    icon: Cpu
  }
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero */}
        <SectionHeading
          eyebrow="ABOUT EDIGENCE LABS"
          title="Software Engineering Built for Modern Businesses"
          highlightText="Modern Businesses"
          description="We are a dedicated team of software engineers, system architects, and product designers based in Nairobi, Kenya, helping forward-thinking enterprises build digital systems that scale."
        />

        {/* Mission & Positioning Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-16 p-8 sm:p-12 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="cyan">OUR MISSION</Badge>
            <h2 className="text-3xl font-extrabold text-white">
              Bridging Global Technical Excellence with East African Commercial Impact
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Edigence Labs was founded to eliminate fragile, outdated software in East Africa. Far too many businesses settle for bloated templates, unreliable payment scripts, or vendors that vanish after launch.
            </p>
            <p className="text-slate-300 text-base leading-relaxed">
              We approach software as core business infrastructure. Whether automating fee collection for a 3,000-student school, processing 12,000 monthly ISP M-Pesa renewals, or managing multi-branch inventory, our systems are engineered for rock-solid reliability.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4 text-xs font-mono text-cyan-400">
              <span className="flex items-center gap-1.5 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <MapPin className="w-4 h-4 text-cyan-400" /> Based in Westlands, Nairobi
              </span>
              <span className="flex items-center gap-1.5 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% In-House Engineering
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-950 p-8 rounded-2xl border border-slate-800 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs uppercase font-mono text-cyan-400 block mb-1">OUR CORE MANTRA</span>
              <h3 className="text-2xl font-extrabold text-white font-mono">{COMPANY.mantra}</h3>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold font-mono">1</div>
                <div>
                  <strong className="text-white block text-sm">BUILD</strong>
                  Create resilient web applications, mobile platforms, and digital portals.
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold font-mono">2</div>
                <div>
                  <strong className="text-white block text-sm">AUTOMATE</strong>
                  Eliminate repetitive admin work with M-Pesa, eTIMS, POS, and SMS integrations.
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold font-mono">3</div>
                <div>
                  <strong className="text-white block text-sm">GROW</strong>
                  Scale operations effortlessly with 99.9% uptime SLA support.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="my-20">
          <SectionHeading
            eyebrow="OUR VALUES"
            title="What Drives Our Software Development"
            highlightText="Software Development"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{val.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="my-20">
          <SectionHeading
            eyebrow="CLIENT VERDICT"
            title="Trusted by Business Leaders Across Kenya"
            highlightText="Leaders Across Kenya"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 relative flex flex-col justify-between">
                <div>
                  <Quote className="w-8 h-8 text-cyan-500/30 mb-4" />
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic mb-6">
                    &quot;{t.quote}&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-cyan-400">{t.role}, {t.company}</p>
                    <p className="text-[10px] font-mono text-slate-500">{t.location}</p>
                  </div>
                  <Badge variant="cyan">{t.projectWorkedOn.split(" ")[0]}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <CTA />
    </div>
  );
}
