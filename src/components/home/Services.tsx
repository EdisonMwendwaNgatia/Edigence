"use client";

import React from "react";
import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export const Services: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="WHAT WE BUILD"
          title="Software Solutions Engineered for Growth"
          highlightText="Growth"
          description="We build purpose-driven digital products that solve operational bottlenecks, automate fee collection, and scale business operations."
        />

        {/* Single-column on mobile, 2 cols on md, 3 cols on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <Button
            variant="outline"
            size="lg"
            href="/services"
            className="w-full sm:w-auto justify-center !min-h-[52px]"
          >
            Explore All Services <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};
