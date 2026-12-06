import React from "react";
import Link from "next/link";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { Box, ArrowUpRight } from "lucide-react";
import { FooterParticleWave } from "@/components/layout/FooterParticleWave";

const linkClass =
  "inline-block rounded-sm py-0.5 text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const headingClass = "text-xs text-neutral-500";

export const Footer: React.FC = () => {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/8 bg-[#070707] pt-16 text-sm text-neutral-400 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 50% 0%, rgba(255,255,255,0.04), transparent 70%)",
        }}
      />
      <FooterParticleWave />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="Edigence Labs, home"
              className="group flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Box
                className="h-5 w-5 text-white transition-transform duration-500 group-hover:rotate-12"
                strokeWidth={1.5}
              />
              <span className="text-[17px] leading-none tracking-tight text-white">
                <span className="font-medium">Edigence</span>{" "}
                <span className="font-light text-neutral-500">Labs</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs leading-relaxed text-neutral-400">
              Custom web apps, e-commerce stores, POS automation and business
              portals for Kenyan businesses.
            </p>

            <p className="mt-5 text-xs text-neutral-500">{COMPANY.mantra}</p>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 lg:col-start-6">
            <h4 className={headingClass}>Services</h4>
            <ul className="mt-4 space-y-1.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className={headingClass}>Company</h4>
            <ul className="mt-4 space-y-1.5">
              <li>
                <Link href="/about" className={linkClass}>About</Link>
              </li>
              <li>
                <Link href="/projects" className={linkClass}>Projects</Link>
              </li>
              <li>
                <Link href="/services" className={linkClass}>Industries</Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className={headingClass}>Get in touch</h4>
            <ul className="mt-4 space-y-3 leading-relaxed">
              <li>{COMPANY.officeAddress}</li>
              <li>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                  className={linkClass}
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className={`${linkClass} break-all`}>
                  {COMPANY.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/12 px-4 text-[13px] text-neutral-200 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  WhatsApp us
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/8 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Edigence Labs. All rights reserved.</p>
          <p>Nairobi, Kenya</p>
        </div>
      </div>
    </footer>
  );
};
