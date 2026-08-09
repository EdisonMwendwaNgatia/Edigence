import React from "react";
import Link from "next/link";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { Code2, Phone, Mail, MapPin, MessageSquare, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 text-slate-400 text-sm relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800/60">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-400 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-400">
                  <Code2 className="w-4 h-4" />
                </div>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Edigence <span className="text-cyan-400">Labs</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Engineered software solutions for modern Kenyan businesses. We build custom web apps, e-commerce stores, POS automation, and high-performance business portals.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{COMPANY.mantra}</span>
            </div>
          </div>

          {/* Core Services Column */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-white font-semibold">Our Services</h4>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="hover:text-cyan-400 transition-colors inline-block py-0.5"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-white font-semibold">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">About Edigence</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-cyan-400 transition-colors">Selected Work</Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-cyan-400 transition-colors">Industry Solutions</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">Start a Project</Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-white font-semibold">Direct Contact</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{COMPANY.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 pt-1">
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-900/50 font-semibold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Direct WhatsApp <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} Edigence Labs. All rights reserved. Registered in Kenya.</p>
          <div className="flex gap-6">
            <span>Built with Next.js & TypeScript</span>
            <span>Nairobi, Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
