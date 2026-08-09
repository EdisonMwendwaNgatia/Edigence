"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/company";
import { ArrowRight, MessageSquare, PhoneCall } from "lucide-react";

export const CTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden border-t border-slate-800/80">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[700px] h-[200px] sm:h-[400px] bg-cyan-500/10 rounded-full blur-[80px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="p-6 sm:p-10 lg:p-14 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl relative overflow-hidden">

          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] sm:text-xs font-mono font-medium">
            READY TO TRANSFORM YOUR OPERATIONS?
          </div>

          {/* Responsive headline */}
          <h2
            className="font-extrabold text-white tracking-tight leading-tight mb-4 font-sans"
            style={{ fontSize: "clamp(1.5rem, 5vw + 0.5rem, 3rem)" }}
          >
            Let&apos;s Build Software That Moves Your Business Forward.
          </h2>

          <p
            className="text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed"
            style={{ fontSize: "clamp(0.875rem, 2vw + 0.25rem, 1.125rem)" }}
          >
            Whether you need a custom web portal, M-Pesa store, mobile application, or POS automation system, our engineering team in Nairobi is ready to turn your vision into production reality.
          </p>

          {/* Stacked on mobile, inline on sm+ */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button
              variant="cyan"
              size="lg"
              href="/contact"
              className="w-full sm:w-auto justify-center !min-h-[52px]"
            >
              Start a Project <ArrowRight className="w-5 h-5 ml-1" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              external
              className="w-full sm:w-auto justify-center !min-h-[52px]"
            >
              <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0" /> WhatsApp Technical Desk
            </Button>
          </div>

          <div className="mt-6 sm:mt-8 pt-5 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs font-mono text-slate-400">
            <a
              href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
              className="tap-target flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-cyan-400" /> {COMPANY.phone}
            </a>
            <span className="hidden sm:block">•</span>
            <span>Zero Commitment Consultation</span>
          </div>

        </div>
      </div>
    </section>
  );
};
