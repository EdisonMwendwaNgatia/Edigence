import React from "react";
import Metadata from "next";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, ArrowRight, Globe, Layout, Smartphone, ShoppingCart, Cpu, Server } from "lucide-react";
import { CTA } from "@/components/home/CTA";

export const metadata = {
  title: "Services & Technical Capabilities",
  description: "Comprehensive software engineering services: Business Websites, Web Applications, Mobile Apps, E-commerce, POS Business Automation, Deployment & Support in Kenya."
};

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Layout,
  Smartphone,
  ShoppingCart,
  Cpu,
  Server
};

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero */}
        <SectionHeading
          eyebrow="OUR SERVICES"
          title="Software Solutions Built Around Your Business Goals"
          highlightText="Your Business Goals"
          description="We don't sell generic tech stacks; we engineer custom web, mobile, and automation solutions that drive revenue, automate workflows, and reduce operational overhead."
        />

        {/* Detailed Services Deep Dive */}
        <div className="space-y-16 mt-16">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconName] || Globe;
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-32 p-8 sm:p-12 rounded-3xl bg-slate-900/60 border border-slate-800/90 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/40"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Specs */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <Badge variant="cyan">{service.techStack[0]}</Badge>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{service.title}</h2>
                      </div>
                    </div>

                    <p className="text-slate-300 text-base leading-relaxed">
                      {service.fullDescription}
                    </p>

                    {/* Target Business Use Cases */}
                    <div>
                      <h4 className="text-xs uppercase font-mono tracking-wider text-cyan-400 mb-3">
                        Ideal Business Applications
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.useCases.map((uc, uIdx) => (
                          <div key={uIdx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                            <span>{uc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Target Audience */}
                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 text-xs text-slate-400">
                      <strong className="text-slate-200">Target Audience:</strong> {service.targetAudience}
                    </div>
                  </div>

                  {/* Right Deliverables & Tech Tags */}
                  <div className="lg:col-span-5 space-y-6 bg-slate-950/80 p-6 sm:p-8 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs uppercase font-mono tracking-wider text-teal-400 mb-4">
                        Key Engineering Deliverables
                      </h4>
                      <ul className="space-y-3">
                        {service.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mt-6 mb-3">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {service.techStack.map((tech, tIdx) => (
                          <Badge key={tIdx} variant="slate">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-800">
                      <Button
                        variant="cyan"
                        size="md"
                        href={`/contact?service=${service.slug}`}
                        className="w-full"
                      >
                        Request {service.title} Proposal <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>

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
