"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShieldCheck, Cpu, Smartphone, Zap, Lock, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Credible Engineering Rigor",
    description: "We write clean, typed, modular code using Next.js and TypeScript. No fragile templates or insecure plugins."
  },
  {
    icon: Smartphone,
    title: "Kenyan Ecosystem Native",
    description: "Deep integration with Safaricom M-Pesa Daraja 2.0, KRA eTIMS tax devices, SMS gateways, and local payment rails."
  },
  {
    icon: Zap,
    title: "Sub-Second Speed & Reliability",
    description: "Optimised for mobile 3G/4G connections with global edge caching on Vercel and cloud nodes."
  },
  {
    icon: Cpu,
    title: "Zero Bloatware & Pure Logic",
    description: "Every module is engineered specifically for your business workflow, keeping your system lean and maintainable."
  },
  {
    icon: Lock,
    title: "Data Protection & Security",
    description: "Built-in compliance with the Kenya Data Protection Act, SSL encryption, and strict role-based access controls."
  },
  {
    icon: Headphones,
    title: "Dedicated Local SLA Support",
    description: "Direct phone, email, and WhatsApp SLA support from engineers located right here in Nairobi."
  }
];

export const WhyEdigence: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="WHY EDIGENCE LABS"
          title="Why Forward-Thinking Businesses Partner With Us"
          highlightText="Partner With Us"
          description="We bridge global technical standards with deep local understanding of the East African commercial environment."
        />

        {/* 2-column grid on mobile (compact), 3-col on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 backdrop-blur-sm transition-all duration-300 group"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-800 border border-slate-700/60 group-hover:border-cyan-500/50 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform mb-4 sm:mb-5">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
