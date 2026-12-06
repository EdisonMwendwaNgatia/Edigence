import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";

export const Services: React.FC = () => {
  return (
    <section className="relative bg-[#070707] py-20 sm:py-28 lg:py-32">
      {/* Hairline that separates the hero from this section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading: left-aligned like the hero, supporting copy on the right */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 className="max-w-2xl text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl lg:col-span-7 lg:text-5xl">
            Software solutions engineered for growth
          </h2>

          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              Purpose-built digital products that remove operational bottlenecks,
              automate payments and help your business scale.
            </p>
            <Link
              href="/services"
              className="group mt-5 inline-flex items-center gap-1.5 rounded-sm text-sm text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore all services
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {SERVICES.slice(0, 3).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};
