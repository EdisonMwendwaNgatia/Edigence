"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { ProjectsHero } from "@/components/projects/ProjectsHero";

const CATEGORIES = [
  "All",
  "Web Application",
  "Business Website",
  "E-commerce",
  "Business Automation",
  "Mobile Application",
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");

  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="bg-[#070707]">
      {/* ── Hero ────────────────────────────────────── */}
      <ProjectsHero
        projectCount={PROJECTS.length}
        categoryCount={CATEGORIES.length - 1}
      />

      {/* ── Sticky filter bar ───────────────────────── */}
      <div
        id="showcase"
        className="sticky top-16 z-30 scroll-mt-16 border-y border-white/8 bg-[#070707]/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
          <div
            className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            style={{ scrollbarWidth: "none" }}
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  filter === cat
                    ? "bg-white font-medium text-black"
                    : "border border-white/10 text-neutral-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="hidden shrink-0 text-xs tabular-nums text-neutral-500 sm:block">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      {/* ── Showcase ────────────────────────────────── */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {filtered.length > 0 ? (
          <div key={filter}>
            {filtered.map((project, i) => (
              <ProjectShowcase key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <p className="py-32 text-center text-sm text-neutral-500">
            No projects in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}
