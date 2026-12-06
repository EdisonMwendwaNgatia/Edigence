import React from "react";
import Link from "next/link";
import { ServiceItem } from "@/data/services";
import { Globe, Layout, Smartphone, ShoppingCart, Cpu, Server, ArrowUpRight } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Layout,
  Smartphone,
  ShoppingCart,
  Cpu,
  Server,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const Icon = iconMap[service.iconName] || Globe;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-linear-to-b from-white/4.5 to-white/1 p-6 transition-colors duration-300 hover:border-white/20 sm:p-7">
      {/* Light catching the top edge, like the polished cubes in the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Glossy black tile, one face of a cube */}
      <div
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 text-white"
        style={{
          background:
            "radial-gradient(120% 120% at 20% 0%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 45%), linear-gradient(145deg, #2a2d33 0%, #0c0d10 70%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        <Icon className="h-5 w-5" strokeWidth={1.5} />
      </div>

      <h3 className="mt-7 text-xl font-medium tracking-tight text-white">
        {service.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
        {service.shortDescription}
      </p>

      <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-6">
        {service.deliverables.slice(0, 3).map((item, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-neutral-300">
            <span
              aria-hidden="true"
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-500"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Whole card is the tap target via the stretched link */}
      <Link
        href={`/contact?service=${service.slug}`}
        className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 text-sm text-white after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Build this
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </article>
  );
};
