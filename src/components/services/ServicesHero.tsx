import React from "react";
import { PageHero } from "@/components/ui/PageHero";

interface ServicesHeroProps {
  serviceCount: number;
  industryCount: number;
}

const LINKS = [
  { label: "What we build", href: "#services" },
  { label: "Industries we serve", href: "#industries" },
];

export const ServicesHero: React.FC<ServicesHeroProps> = ({ serviceCount, industryCount }) => (
  <PageHero
    label="Our services"
    heading="Software built around your business goals"
    description="Custom web, mobile and automation systems that bring in revenue, take work off your team and cut running costs."
    ghost="Services"
  >
    <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
      <nav aria-label="On this page" className="flex flex-wrap gap-2.5">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full border border-white/10 px-4 py-2 text-[13px] text-neutral-400 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <dl className="flex items-center gap-8 border-t border-white/8 pt-6 sm:gap-10 sm:border-t-0 sm:pt-0">
        <div>
          <dt className="text-xs text-neutral-500">Services</dt>
          <dd className="mt-1 text-2xl font-light tabular-nums text-white">
            {String(serviceCount).padStart(2, "0")}
          </dd>
        </div>
        <div className="h-10 w-px bg-white/8" aria-hidden="true" />
        <div>
          <dt className="text-xs text-neutral-500">Industries</dt>
          <dd className="mt-1 text-2xl font-light tabular-nums text-white">
            {String(industryCount).padStart(2, "0")}
          </dd>
        </div>
      </dl>
    </div>
  </PageHero>
);
