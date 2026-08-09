/* eslint-disable react/jsx-no-comment-textnodes */
"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { COMPANY } from "@/data/company";
import { ArrowRight, ShieldCheck, Zap, Server, MessageSquare, CheckCircle2, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-svh pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-32 overflow-hidden flex items-center bg-slate-950">
      {/* Dynamic Grid Background — slightly reduced opacity on small screens */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-size-[3rem_3rem] sm:bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-15 sm:opacity-25" />

      {/* Radial glows — toned down on mobile to avoid rendering cost */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-150 h-80 sm:h-150 bg-cyan-500/10 rounded-full blur-[80px] sm:blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 sm:right-10 w-48 sm:w-96 h-48 sm:h-96 bg-teal-500/5 sm:bg-teal-500/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* ── Left Hero Content ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 sm:space-y-6 text-left"
          >
            {/* Top Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 p-1.5 pr-3 sm:pr-4 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md max-w-full overflow-hidden">
              <Badge variant="cyan" className="shrink-0 whitespace-nowrap text-[10px] sm:text-xs">
                DIGITAL TRANSFORMATION
              </Badge>
              <span className="text-[11px] sm:text-xs text-slate-300 font-mono flex items-center gap-1 truncate">
                Nairobi, Kenya <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              </span>
            </div>

            {/* Main Headline */}
            {/* clamp: 26px at 320px → 38px at 640px → 60px at 1280px */}
            <h1
              className="font-extrabold tracking-tight text-white leading-[1.12] font-sans"
              style={{ fontSize: "clamp(1.625rem, 5.5vw + 0.5rem, 3.75rem)" }}
            >
              We build software that{" "}
              <span className="bg-linear-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                moves businesses forward.
              </span>
            </h1>

            {/* Supporting copy — tighter on 320px */}
            <p
              className="text-slate-300 leading-relaxed font-normal max-w-2xl"
              style={{ fontSize: "clamp(0.9rem, 2.5vw + 0.25rem, 1.25rem)" }}
            >
              From web apps and M-Pesa e-commerce stores to POS automation and cloud systems — engineered specifically for modern Kenyan enterprises.
            </p>

            {/* Key Value Bullets */}
            <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 pt-1">
              {[
                "M-Pesa API Native",
                "99.9% Uptime",
                "Zero Bloatware"
              ].map((bullet) => (
                <div key={bullet} className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            {/* CTAs — stacked on mobile, side-by-side on sm+ */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <Button
                variant="cyan"
                size="lg"
                href="/contact"
                className="w-full sm:w-auto justify-center min-h-13!"
              >
                Start a Project <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                external
                className="w-full sm:w-auto justify-center min-h-13!"
              >
                <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>WhatsApp Us</span>
              </Button>
            </div>

            {/* Stats row */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-3 sm:gap-4">
              {COMPANY.stats.slice(0, 3).map((stat, idx) => (
                <div key={idx}>
                  <div
                    className="font-extrabold font-mono text-white leading-none"
                    style={{ fontSize: "clamp(1.25rem, 4vw, 1.875rem)" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right Visual: Terminal Widget ────────── */}
          {/* Hidden on very small screens, visible sm+ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative hidden sm:block"
          >
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">

              {/* Window Controls */}
              <div className="px-4 py-3 bg-slate-950 border-b border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 truncate">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" /> edigence-core-stack.config.ts
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded shrink-0">
                  ONLINE
                </span>
              </div>

              {/* Code Block */}
              <div className="p-5 font-mono text-xs text-slate-300 space-y-3 leading-relaxed bg-slate-950/70">
                <div className="text-slate-500">// Edigence Labs Engine</div>
                <div>
                  <span className="text-cyan-400">const</span> <span className="text-white">architecture</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">frontend</span>: <span className="text-emerald-400">&quot;Next.js 14+ (App Router) + TypeScript&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">payments</span>: <span className="text-emerald-400">&quot;Safaricom M-Pesa STK Push / Daraja 2.0&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">automation</span>: <span className="text-emerald-400">&quot;Realtime POS + KRA eTIMS Payloads&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">security</span>: <span className="text-emerald-400">&quot;SSL + Web Application Firewall&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">speed</span>: <span className="text-emerald-400">&quot;Sub-1s Global Edge Cache&quot;</span>
                </div>
                <div>&#125;;</div>

                {/* Animated Payload Box */}
                <div className="mt-4 p-3 bg-slate-900 rounded-xl border border-cyan-500/30 text-[11px] space-y-1.5">
                  <div className="flex items-center justify-between text-cyan-400 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" /> M-Pesa Checkout Stream
                    </span>
                    <span className="text-emerald-400">200 OK</span>
                  </div>
                  <div className="text-slate-400 text-[10px]">
                    Payload: KES 15,400.00 → SpringsGardens Fee Portal
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-linear-to-r from-cyan-500 to-emerald-400 h-full w-full animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Bottom Badge */}
              <div className="px-5 py-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <ShieldCheck className="w-4 h-4" /> Enterprise Grade
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Server className="w-3.5 h-3.5 text-teal-400" /> Kenya Cloud Nodes
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
