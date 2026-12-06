import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

export const FeaturedProjects: React.FC = () => {
  const featured = PROJECTS.slice(0, 3);

  return (
    <section className="relative isolate overflow-hidden border-t border-white/8 bg-[#070707] py-20 sm:py-24 lg:py-32">
      {/* Same grey wash as the hero, mirrored to the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 10% 0%, rgba(255,255,255,0.05), transparent 70%)",
        }}
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Software we&apos;ve built and shipped
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              School platforms, an ISP portal, e-commerce stores and an AI
              prototype. Real products, running today.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-1.5 rounded-sm text-sm text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View all projects and pricing
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
