"use client";

import React, { useState } from "react";
import { COMPANY } from "@/data/company";
import { Button } from "./Button";
import { Send, CheckCircle2, MessageSquare, PhoneCall, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContactFormProps {
  initialService?: string;
  className?: string;
}

const PROJECT_TYPES = [
  "Business Website",
  "Web Application",
  "Mobile Application",
  "E-commerce Store",
  "Business Automation",
  "Deployment & Support",
  "Other / Custom Project"
];

export const ContactForm: React.FC<ContactFormProps> = ({ initialService, className }) => {
  const [selectedType, setSelectedType] = useState<string>(
    initialService || PROJECT_TYPES[0]
  );
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const messageText = `Hello Edigence Labs!%0A%0A*New Project Inquiry*%0A- *Project Type:* ${encodeURIComponent(selectedType)}%0A- *Name:* ${encodeURIComponent(name)}%0A- *Phone/WhatsApp:* ${encodeURIComponent(phone)}%0A- *Email:* ${encodeURIComponent(email)}%0A- *Details:* ${encodeURIComponent(description)}`;
    const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${messageText}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (typeof window !== "undefined") window.open(whatsappUrl, "_blank");
    }, 600);
  };

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 sm:p-10 bg-slate-900/90 border border-cyan-500/40 rounded-2xl text-center shadow-2xl backdrop-blur-md"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500/30">
              <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Project Inquiry Received!</h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
              Thank you, <span className="text-cyan-400 font-semibold">{name}</span>. We&apos;ve pre-opened WhatsApp so you can instantly chat with an Edigence Labs lead software engineer.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="cyan"
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                external
                className="w-full sm:w-auto justify-center !min-h-[52px]"
              >
                <MessageSquare className="w-4 h-4 mr-2" /> Chat on WhatsApp Now
              </Button>
              <Button
                variant="outline"
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto justify-center !min-h-[52px]"
              >
                Submit Another Request
              </Button>
            </div>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-8 lg:p-10 bg-slate-900/70 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-md space-y-6"
          >
            <div className="border-b border-slate-800/80 pb-4">
              <h3 className="text-lg sm:text-2xl font-bold text-white">Start Your Project</h3>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Tell us about your business goals. Zero commitment, instant response from our Nairobi technical team.
              </p>
            </div>

            {/* Step 1: Project Type chips */}
            <div>
              <label className="block text-xs uppercase font-mono text-cyan-400 tracking-wider mb-3">
                1. Select Project Type *
              </label>
              {/* 2-col on mobile to keep chips large enough to tap */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PROJECT_TYPES.map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`
                      min-h-[48px] px-3 py-2.5 rounded-xl text-xs font-medium border text-left transition-all leading-snug
                      ${selectedType === type
                        ? "bg-cyan-500/20 border-cyan-500 text-cyan-300 font-semibold shadow-sm"
                        : "bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      }
                    `}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Description */}
            <div>
              <label className="block text-xs uppercase font-mono text-cyan-400 tracking-wider mb-2">
                2. Short Project Description *
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What problem are you solving? E.g., 'We need an e-commerce website with M-Pesa checkout for our retail business in Nairobi...'"
                inputMode="text"
                className="w-full px-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none"
              />
            </div>

            {/* Step 3: Contact Info — single column on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs uppercase font-mono text-slate-400 tracking-wider mb-1.5">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. David Mwangi"
                  className="w-full px-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors min-h-[48px]"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs uppercase font-mono text-slate-400 tracking-wider mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0712 345 678"
                  className="w-full px-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors min-h-[48px]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs uppercase font-mono text-slate-400 tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="david@company.co.ke"
                  className="w-full px-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors min-h-[48px]"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800/60">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" /> Fast Turnaround
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" /> Free Architecture Consultation
                </span>
              </div>

              <Button
                type="submit"
                variant="cyan"
                size="lg"
                className="w-full sm:w-auto justify-center !min-h-[52px]"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Initiating Inquiry..."
                ) : (
                  <>Submit & Chat on WhatsApp <Send className="w-4 h-4 ml-1.5" /></>
                )}
              </Button>
            </div>
          </form>
        )}
      </AnimatePresence>

      {/* Quick Direct Channel Links */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <a
          href={`https://wa.me/${COMPANY.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[64px] p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 hover:border-emerald-500/50 flex items-center gap-3 transition-colors group active:bg-emerald-950/40"
        >
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono text-emerald-400 block uppercase tracking-wide">Primary Channel</span>
            <span className="text-sm font-semibold text-white">WhatsApp Chat</span>
          </div>
        </a>

        <a
          href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
          className="min-h-[64px] p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 flex items-center gap-3 transition-colors group active:bg-slate-900"
        >
          <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono text-slate-400 block uppercase tracking-wide">Direct Call</span>
            <span className="text-sm font-semibold text-white">{COMPANY.phone}</span>
          </div>
        </a>

        <a
          href={`mailto:${COMPANY.email}`}
          className="min-h-[64px] p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 flex items-center gap-3 transition-colors group active:bg-slate-900"
        >
          <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono text-slate-400 block uppercase tracking-wide">Email Desk</span>
            <span className="text-sm font-semibold text-white break-all">{COMPANY.email}</span>
          </div>
        </a>
      </div>
    </div>
  );
};
