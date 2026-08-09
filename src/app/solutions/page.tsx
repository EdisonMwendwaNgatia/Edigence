import React from "react";
import { SOLUTIONS } from "@/data/solutions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GraduationCap, ShoppingBag, Compass, Wifi, Activity, Truck, CheckCircle2, ArrowRight } from "lucide-react";
import { CTA } from "@/components/home/CTA";

export const metadata = {
  title: "Industry Solutions Kenya",
  description: "Custom software solutions tailored for Kenyan Education, Retail POS, Hospitality, ISPs, Healthcare, and Logistics industries."
};

const iconMap: Record<string, React.ElementType> = {
  GraduationCap,
  ShoppingBag,
  Compass,
  Wifi,
  Activity,
  Truck
};

export default function SolutionsPage() {
  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="INDUSTRY SOLUTIONS"
          title="Pre-Engineered Architecture for Kenyan Commercial Sectors"
          highlightText="Kenyan Commercial Sectors"
          description="Accelerate your digital rollout with proven software blueprints tailored to the specific operational realities of East African enterprises."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {SOLUTIONS.map((sol) => {
            const Icon = iconMap[sol.iconName] || GraduationCap;
            return (
              <div
                key={sol.id}
                className="bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between backdrop-blur-sm transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <Badge variant="cyan">{sol.industry}</Badge>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {sol.headline}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {sol.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-800/60">
                    <span className="text-xs uppercase font-mono text-cyan-400 tracking-wider block">
                      Core System Capabilities
                    </span>
                    {sol.keyFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/40 mt-8">
                  <Button
                    variant="outline"
                    size="sm"
                    href={`/contact?solution=${sol.slug}`}
                    className="w-full justify-between"
                  >
                    <span>Request Demo & Scope</span>
                    <ArrowRight className="w-4 h-4 text-cyan-400" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-20">
        <CTA />
      </div>
    </div>
  );
}
