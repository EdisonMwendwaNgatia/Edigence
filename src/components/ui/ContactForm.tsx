"use client";

import React, { useState } from "react";
import { COMPANY } from "@/data/company";
import { Send, Check, ArrowRight } from "lucide-react";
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
  "Other / Custom Project",
];

/**
 * The page passes the ?service= / ?solution= slug (e.g. "web-applications"),
 * which is not one of the chip labels. Map it to the closest chip.
 */
function resolveProjectType(initial?: string): string {
  if (!initial) return PROJECT_TYPES[0];
  const exact = PROJECT_TYPES.find((t) => t.toLowerCase() === initial.toLowerCase());
  if (exact) return exact;

  const s = initial.toLowerCase();
  if (/(e-?commerce|shop|store)/.test(s)) return "E-commerce Store";
  if (/(mobile|android|ios)/.test(s)) return "Mobile Application";
  if (/(^|-)pos(-|$)|automation|erp/.test(s)) return "Business Automation";
  if (/(deploy|support|hosting|maintenance)/.test(s)) return "Deployment & Support";
  if (/(web-?app|application|platform|portal|dashboard)/.test(s)) return "Web Application";
  if (/(website|site|landing)/.test(s)) return "Business Website";
  return "Other / Custom Project";
}

const glass: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.012))",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
};

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/3 px-4 text-sm text-white placeholder-neutral-600 transition-colors focus:border-white/40 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30";

export const ContactForm: React.FC<ContactFormProps> = ({ initialService, className }) => {
  const [selectedType, setSelectedType] = useState<string>(() =>
    resolveProjectType(initialService)
  );
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = [
      "Hello Edigence Labs!",
      "",
      "*New project inquiry*",
      `- *Project type:* ${selectedType}`,
      `- *Name:* ${name}`,
      `- *Phone/WhatsApp:* ${phone}`,
      `- *Email:* ${email}`,
      `- *Details:* ${description}`,
    ].join("\n");

    const url = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Open inside the click handler: a delayed window.open is blocked as a
    // popup by Safari and most mobile browsers.
    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  };

  const reset = () => {
    setWhatsappUrl(null);
    setDescription("");
  };

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {whatsappUrl ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl border border-white/8 p-8 text-center sm:p-12"
            style={glass}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/10 text-cyan-400">
              <Check className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-2xl font-light tracking-tight text-white sm:text-3xl">
              Your message is ready in WhatsApp
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
              Thanks, {name}. We opened WhatsApp with your details filled in.
              Press send there and an Edigence Labs engineer will pick it up.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-neutral-200 sm:w-auto"
              >
                Open WhatsApp again
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={reset}
                className="rounded-sm text-sm text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Send another request
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-8 rounded-3xl border border-white/8 p-6 sm:p-8 lg:p-10"
            style={glass}
          >
            <div>
              <h2 className="text-2xl font-light tracking-tight text-white sm:text-3xl">
                Start your project
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">
                Tell us what you need. No commitment, and your message goes
                straight to our engineers on WhatsApp.
              </p>
            </div>

            {/* Project type: real radio inputs, styled as pills */}
            <fieldset>
              <legend className="mb-3 text-xs text-neutral-500">What do you need? *</legend>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => {
                  const id = `type-${type.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                  return (
                    <div key={type}>
                      <input
                        id={id}
                        type="radio"
                        name="projectType"
                        value={type}
                        checked={selectedType === type}
                        onChange={() => setSelectedType(type)}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={id}
                        className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-white/10 px-4 text-[13px] text-neutral-400 transition-colors hover:border-white/25 hover:text-white peer-checked:border-white peer-checked:bg-white peer-checked:text-black peer-checked:hover:text-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white"
                      >
                        {type}
                      </label>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="contact-description" className="mb-2 block text-xs text-neutral-500">
                Tell us about it *
              </label>
              <textarea
                id="contact-description"
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What problem are you solving? For example: an online store with M-Pesa checkout for our retail business in Nairobi."
                className={`${fieldClass} resize-none py-3 leading-relaxed`}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs text-neutral-500">
                  Your name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="David Mwangi"
                  className={`${fieldClass} h-12`}
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-xs text-neutral-500">
                  Phone or WhatsApp *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0712 345 678"
                  className={`${fieldClass} h-12`}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact-email" className="mb-2 block text-xs text-neutral-500">
                  Email *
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
                  className={`${fieldClass} h-12`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-5 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <ul className="space-y-1.5 text-xs text-neutral-500">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  Fast turnaround
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  Free architecture consultation
                </li>
              </ul>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                Send via WhatsApp
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
