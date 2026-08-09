"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ui/ContactForm";
import { MapPin, Phone, Mail, MessageSquare, Clock, ShieldCheck, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How fast can Edigence Labs start my project?",
    a: "We typically initiate project scoping within 24 hours of your inquiry. Once requirements and architecture are finalized, our engineering sprints commence immediately."
  },
  {
    q: "How does the M-Pesa integration work?",
    a: "We integrate directly with Safaricom M-Pesa Daraja 2.0 (STK Push, C2B, and B2C). Customers receive instant payment prompts on their phones, and your system automatically reconciles orders within seconds."
  },
  {
    q: "Do I own the source code after launch?",
    a: "Yes, 100%. Upon final project completion, full intellectual property and repository rights (GitHub/GitLab) are transferred to your organization."
  },
  {
    q: "What ongoing support do you offer?",
    a: "We offer 24/7 SLA maintenance contracts covering hosting management, security updates, database backups, bug fixes, and feature enhancements."
  }
];

function ContactContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || searchParams.get("solution") || undefined;

  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <SectionHeading
          eyebrow="CONTACT US"
          title="Let's Discuss Your Project Requirements"
          highlightText="Project Requirements"
          description="Ready to build, automate, or scale your software? Reach out directly to our engineering desk in Nairobi. Zero account creation required."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          
          {/* Left Contact Info Panel */}
          <div className="lg:col-span-4 space-y-6 bg-slate-900/60 p-8 rounded-3xl border border-slate-800 backdrop-blur-xl">
            <h3 className="text-xl font-bold text-white mb-2">Direct Contact Details</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Connect via your preferred communication channel. WhatsApp is monitored 24/7 by our technical team.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-800/80">
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-emerald-400 block">Primary Channel</span>
                  <span className="text-sm font-semibold text-white">WhatsApp Instant Chat</span>
                </div>
              </a>

              <a
                href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-slate-200 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Direct Phone</span>
                  <span className="text-sm font-semibold text-white">{COMPANY.phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-slate-200 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Email Desk</span>
                  <span className="text-sm font-semibold text-white">{COMPANY.email}</span>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Nairobi Office</span>
                  <span className="text-xs text-slate-300 block">{COMPANY.officeAddress}</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Office Hours</span>
                  <span className="text-xs text-slate-300">{COMPANY.workingHours}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/20 text-xs text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
              <span>Strict Privacy Policy • We never share client project specifications with third parties.</span>
            </div>
          </div>

          {/* Right Frictionless Form */}
          <div className="lg:col-span-8">
            <ContactForm initialService={serviceParam} />
          </div>

        </div>

        {/* FAQs */}
        <div className="mt-24 pt-16 border-t border-slate-800/80">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Common Questions Before Starting a Project"
            highlightText="Starting a Project"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
                <h4 className="text-base font-bold text-white mb-2 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed pl-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="pt-32 pb-20 text-center text-slate-400">Loading Contact Desk...</div>}>
      <ContactContent />
    </Suspense>
  );
}
