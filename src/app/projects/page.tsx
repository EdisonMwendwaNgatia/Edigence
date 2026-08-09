"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/components/home/CTA";

export default function ProjectsPage() {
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
    <div className="pt-28 sm:pt-32 pb-16 sm:pb-20 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero */}
        <SectionHeading
          eyebrow="PORTFOLIO & CASE STUDIES"
          title="Engineered Solutions Built by Edigence Labs"
          highlightText="Built by Edigence Labs"
          description="Explore our authentic projects across web applications, school portals, ISP sites, mobile e-commerce apps, POS tools, and AI prototypes—complete with starting pricing."
        />

        {/* Filter Pills — horizontal scroll on mobile */}
        <div
          className="flex gap-2 mb-10 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center"
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`
                shrink-0 px-4 py-2.5 rounded-xl text-xs font-mono font-medium transition-all min-h-[44px] whitespace-nowrap
                ${filter === cat
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20"
                  : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid — single col mobile, 2-col md, 3-col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>

      <div className="mt-16 sm:mt-20">
        <CTA />
      </div>
    </div>
  );
}
