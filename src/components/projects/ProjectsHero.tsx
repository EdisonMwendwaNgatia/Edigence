import React from "react";
import { PageHero } from "@/components/ui/PageHero";

interface ProjectsHeroProps {
  projectCount: number;
  categoryCount: number;
}

export const ProjectsHero: React.FC<ProjectsHeroProps> = ({ projectCount, categoryCount }) => (
  <PageHero
    label="Our work"
    heading="Projects built for real businesses"
    description="Web applications, school portals, ISP sites, mobile e-commerce apps, POS tools and AI prototypes, each with a starting price."
    ghost="Projects"
  >
    <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
      <nav aria-label="On this page" className="flex flex-wrap gap-2.5">
        <a
          href="#showcase"
          className="rounded-full border border-white/10 px-4 py-2 text-[13px] text-neutral-400 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Browse the work
        </a>
      </nav>

      <dl className="flex items-center gap-8 border-t border-white/8 pt-6 sm:gap-10 sm:border-t-0 sm:pt-0">
        <div>
          <dt className="text-xs text-neutral-500">Projects</dt>
          <dd className="mt-1 text-2xl font-light tabular-nums text-white">
            {String(projectCount).padStart(2, "0")}
          </dd>
        </div>
        <div className="h-10 w-px bg-white/8" aria-hidden="true" />
        <div>
          <dt className="text-xs text-neutral-500">Categories</dt>
          <dd className="mt-1 text-2xl font-light tabular-nums text-white">
            {String(categoryCount).padStart(2, "0")}
          </dd>
        </div>
      </dl>
    </div>
  </PageHero>
);
