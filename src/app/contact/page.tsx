"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { COMPANY } from "@/data/company";
import { ContactForm } from "@/components/ui/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { FormFlyIn } from "@/components/contact/FormFlyIn";
import { Parallax } from "@/components/ui/Parallax";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Plus, ArrowRight } from "lucide-react";

const FAQS = [
  {
    q: "How fast can Edigence Labs start my project?",
    a: "We typically initiate project scoping within 24 hours of your inquiry. Once requirements and architecture are finalized, our engineering sprints commence immediately.",
  },
  {
    q: "How does the M-Pesa integration work?",
    a: "We integrate directly with Safaricom M-Pesa Daraja 2.0 (STK Push, C2B, and B2C). Customers receive instant payment prompts on their phones, and your system automatically reconciles orders within seconds.",
  },
  {
    q: "Do I own the source code after launch?",
    a: "Yes, 100%. Upon final project completion, full intellectual property and repository rights (GitHub/GitLab) are transferred to your organization.",
  },
  {
    q: "What ongoing support do you offer?",
    a: "We offer 24/7 SLA maintenance contracts covering hosting management, security updates, database backups, bug fixes, and feature enhancements.",
  },
];

const rowClass = "flex items-start gap-4 py-4";
const iconClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-neutral-300";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Eased, interruptible auto-scroll. The target is re-read every frame so it
 * stays correct if the layout shifts. Touching, wheeling or pressing a key
 * hands control back to the visitor immediately.
 * Returns a cancel function (which does not fire onDone).
 */
function smoothScrollTo(getTarget: () => number, duration: number, onDone: () => void) {
  const startY = window.scrollY;
  const t0 = performance.now();
  let raf = 0;
  let finished = false;
  const events = ["wheel", "touchstart", "keydown", "mousedown"] as const;
  const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

  function cleanup() {
    cancelAnimationFrame(raf);
    events.forEach((e) => window.removeEventListener(e, interrupt));
  }
  function finish() {
    if (finished) return;
    finished = true;
    cleanup();
    onDone();
  }
  function interrupt() {
    finish();
  }
  function step(now: number) {
    const p = Math.min(1, (now - t0) / duration);
    window.scrollTo({
      top: startY + (getTarget() - startY) * easeInOut(p),
      left: 0,
      behavior: "instant" as ScrollBehavior, // bypasses any CSS scroll-behavior: smooth
    });
    if (p < 1) raf = requestAnimationFrame(step);
    else finish();
  }

  events.forEach((e) => window.addEventListener(e, interrupt, { passive: true }));
  raf = requestAnimationFrame(step);

  return () => {
    finished = true;
    cleanup();
  };
}

function ContactContent() {
  const searchParams = useSearchParams();
  const serviceParam =
    searchParams.get("service") || searchParams.get("solution") || undefined;

  const reduce = !!useReducedMotion();
  const [started, setStarted] = useState(false); // sphere tapped
  const [revealed, setRevealed] = useState(false); // form section mounted
  const [flyIn, setFlyIn] = useState(false); // inputs start flying in
  const sectionRef = useRef<HTMLElement>(null);

  // 1) Message finished typing → pause, then reveal the form section
  const handleMessageDone = () => {
    window.setTimeout(() => setRevealed(true), reduce ? 0 : 500);
  };

  // 2) Section reveals slowly → auto-scroll down to it → 3) inputs fly in
  useEffect(() => {
    if (!revealed) return;
    let cancelScroll: (() => void) | null = null;

    const t = window.setTimeout(
      () => {
        const el = sectionRef.current;
        if (!el) {
          setFlyIn(true);
          return;
        }
        const getTarget = () => el.getBoundingClientRect().top + window.scrollY - 72;

        if (reduce) {
          window.scrollTo({ top: getTarget(), left: 0, behavior: "instant" as ScrollBehavior });
          setFlyIn(true);
          return;
        }
        cancelScroll = smoothScrollTo(getTarget, 1900, () => {
          window.setTimeout(() => setFlyIn(true), 150);
        });
      },
      reduce ? 0 : 700
    );

    return () => {
      window.clearTimeout(t);
      cancelScroll?.();
    };
  }, [revealed, reduce]);

  // Arriving from a "Request a proposal" / "Discuss your needs" link:
  // run the whole sequence automatically
  useEffect(() => {
    if (!serviceParam) return;
    const t = window.setTimeout(() => setStarted(true), 900);
    return () => window.clearTimeout(t);
  }, [serviceParam]);

  return (
    <div className="bg-[#070707]">
      <ContactHero
        started={started}
        onBegin={() => setStarted(true)}
        onMessageDone={handleMessageDone}
      />

      {/* ── Details + form ──────────────────────────── */}
      {revealed && (
        <section
          id="contact-form"
          ref={sectionRef}
          className="overflow-x-clip border-t border-white/8 py-16 sm:py-20 lg:py-24"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease }}
            className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8"
          >
            {/* Contact details */}
            <motion.aside
              initial={reduce ? false : { opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.2 }}
              className="lg:sticky lg:top-28 lg:col-span-4"
            >
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Chat on WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>

              <ul className="mt-6 divide-y divide-white/8 border-y border-white/8">
                <li>
                  <a
                    href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                    className={`${rowClass} group`}
                  >
                    <span className={iconClass}>
                      <Phone className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span>
                      <span className="block text-xs text-neutral-500">Phone</span>
                      <span className="mt-0.5 block text-sm text-white">{COMPANY.phone}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COMPANY.email}`} className={`${rowClass} group`}>
                    <span className={iconClass}>
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-neutral-500">Email</span>
                      <span className="mt-0.5 block break-all text-sm text-white">
                        {COMPANY.email}
                      </span>
                    </span>
                  </a>
                </li>
                <li className={rowClass}>
                  <span className={iconClass}>
                    <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-xs text-neutral-500">Nairobi office</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-neutral-300">
                      {COMPANY.officeAddress}
                    </span>
                  </span>
                </li>
                <li className={rowClass}>
                  <span className={iconClass}>
                    <Clock className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-xs text-neutral-500">Office hours</span>
                    <span className="mt-0.5 block text-sm text-neutral-300">
                      {COMPANY.workingHours}
                    </span>
                  </span>
                </li>
              </ul>

              <p className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-neutral-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                We never share your project details with third parties.
              </p>
            </motion.aside>

            {/* Form: the card is already there, the inputs fly in one by one */}
            <div className="lg:col-span-8">
              <FormFlyIn play={flyIn}>
                <ContactForm initialService={serviceParam} />
              </FormFlyIn>
            </div>
          </motion.div>
        </section>
      )}

      {/* ── FAQ ─────────────────────────────────────── */}
      <section className="border-t border-white/8 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <Parallax distance={16} className="lg:col-span-4">
            <h2 className="max-w-xs text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl">
              Questions before you start
            </h2>
          </Parallax>

          <div className="divide-y divide-white/8 border-y border-white/8 lg:col-span-8">
            {FAQS.map((faq, idx) => (
              <details key={faq.q} className="group py-6" open={idx === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm text-lg font-light tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus className="h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-400">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070707]" />}>
      <ContactContent />
    </Suspense>
  );
}
