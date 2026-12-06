"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, ExternalLink, X } from "lucide-react";
import { ProjectItem } from "@/data/projects";

interface ProjectModalProps {
  project: ProjectItem;
  open: boolean;
  onClose: () => void;
}

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-neutral-400">
    {children}
  </span>
);

/** Case study dialog shared by the home card and the projects page. */
export const ProjectModal: React.FC<ProjectModalProps> = ({ project, open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-110 flex items-end justify-center bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ type: "spring", stiffness: 320, damping: 35 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0a0a0b] p-6 sm:max-h-[90vh] sm:rounded-3xl sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-12">
              <p className="text-xs text-neutral-500">
                {project.category}
                {project.client ? `, ${project.client}` : ""}
                {project.isPrototype ? ", R&D prototype" : ""}
              </p>
              <h2 className="mt-3 text-3xl font-light tracking-tight text-white sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-3 text-sm text-neutral-400">
                Starting from <span className="text-white">{project.startingPrice}</span>
              </p>
            </div>

            <div className="mt-8 divide-y divide-white/8 text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
              <section className="pb-6">
                <h3 className="mb-2 text-xs text-neutral-500">Overview</h3>
                <p>{project.fullDescription}</p>
              </section>

              {project.challenge && (
                <section className="py-6">
                  <h3 className="mb-2 text-xs text-neutral-500">The challenge</h3>
                  <p>{project.challenge}</p>
                </section>
              )}

              {project.solution && (
                <section className="py-6">
                  <h3 className="mb-2 text-xs text-neutral-500">What we built</h3>
                  <p>{project.solution}</p>
                </section>
              )}

              <section className="py-6">
                <h3 className="mb-3 text-xs text-neutral-500">Key features</h3>
                <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="pt-6">
                <h3 className="mb-3 text-xs text-neutral-500">Built with</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Tag key={idx}>{tag}</Tag>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-sm text-neutral-300">
                Need something similar? Tell us about your business and we&apos;ll
                scope it with you.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    View live demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
                >
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
