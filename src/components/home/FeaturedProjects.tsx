"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export const FeaturedProjects: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const categories = [
    "All",
    "Web Application",
    "Business Website",
    "E-commerce",
    "Business Automation",
    "Mobile Application"
  ];

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-slate-900/40 relative overflow-hidden border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Engineered Solutions Built by Edigence Labs"
          highlightText="Built by Edigence Labs"
          description="Explore real software applications, school platforms, ISP portals, mobile e-commerce apps, and AI prototypes."
        />

        {/* ── Category Filter — horizontal scroll on mobile ── */}
        <div
          className="flex gap-2 mb-10 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center"
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`
                shrink-0 px-4 py-2.5 rounded-xl text-xs font-mono font-medium
                transition-all min-h-[44px] whitespace-nowrap
                ${filter === cat
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20"
                  : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Cards: single-column mobile, multi-col md+ ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <Button variant="cyan" size="lg" href="/projects" className="w-full sm:w-auto justify-center !min-h-[52px]">
            View All Projects & Pricing <ArrowRight className="w-5 h-5 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};
