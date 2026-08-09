"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProjectItem } from "@/data/projects";
import { Badge } from "./Badge";
import { ExternalLink, ArrowRight, CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.2 }}
        className="group relative bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 rounded-2xl overflow-hidden flex flex-col justify-between backdrop-blur-sm shadow-xl hover:shadow-cyan-500/10 transition-all duration-300"
      >
        {/* Card Header */}
        <div>
          <div className="relative p-6 bg-slate-950/80 border-b border-slate-800/60 overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all pointer-events-none" />

            <div className="flex items-center justify-between gap-2 mb-3">
              <Badge variant="cyan">{project.category}</Badge>
              {project.isPrototype ? (
                <Badge variant="violet">PROTOTYPE</Badge>
              ) : project.yearCompleted ? (
                <span className="text-xs font-mono text-slate-500">{project.yearCompleted}</span>
              ) : null}
            </div>

            <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
              {project.title}
            </h3>
            {project.client && (
              <span className="text-xs font-mono text-slate-400 mt-1 block">
                {project.client}
              </span>
            )}
          </div>

          {/* Card Body */}
          <div className="p-6 space-y-4">
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
              {project.shortDescription}
            </p>

            {/* Starting Price Box */}
            <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800/70 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Starting from</span>
              <span className="text-sm font-extrabold font-mono text-cyan-400">{project.startingPrice}</span>
            </div>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag, idx) => (
                <Badge key={idx} variant="slate" className="text-[11px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Card Actions */}
        <div className="px-5 pb-5 pt-0 border-t border-slate-800/40 mt-auto flex items-center gap-2">
          <button
            onClick={() => setIsOpen(true)}
            className="flex-1 min-h-12 px-4 rounded-xl bg-slate-800/60 hover:bg-slate-800 active:bg-slate-700 border border-slate-700/60 hover:border-slate-600 text-slate-200 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            View Details
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 px-4 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 active:bg-cyan-500/30 border border-cyan-500/30 hover:border-cyan-500/60 text-cyan-400 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shrink-0"
            >
              Live Demo <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: "spring", stiffness: 320, damping: 35 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative w-full max-w-3xl bg-slate-900 border border-slate-800 shadow-2xl
                rounded-t-2xl sm:rounded-2xl
                max-h-[92vh] sm:max-h-[90vh] overflow-y-auto
                p-5 sm:p-8
              "
            >
              {/* Close Button — 44×44 tap target */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-slate-400 hover:text-white rounded-xl bg-slate-800/60 hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="mb-6 border-b border-slate-800 pb-5">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="cyan">{project.category}</Badge>
                  {project.isPrototype && <Badge variant="violet">R&D PROTOTYPE</Badge>}
                  {project.client && (
                    <span className="text-xs font-mono text-slate-400">• {project.client}</span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{project.title}</h2>
                <div className="mt-2 inline-flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-lg border border-cyan-500/20">
                  <span>Starting from: <strong>{project.startingPrice}</strong></span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="space-y-6 text-slate-300 text-sm sm:text-base leading-relaxed">
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-2">
                    Project Overview
                  </h4>
                  <p className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-slate-300">
                    {project.fullDescription}
                  </p>
                </div>

                {project.challenge && (
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider text-cyan-400 mb-2">
                      Challenge & Objective
                    </h4>
                    <p className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-slate-300">
                      {project.challenge}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider text-teal-400 mb-2">
                      Engineering Approach
                    </h4>
                    <p className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-slate-300">
                      {project.solution}
                    </p>
                  </div>
                )}

                {/* Factual Key Features List */}
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-emerald-400 mb-3">
                    Key Features & Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-2">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="cyan">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA Box */}
              <div className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-950 border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-cyan-400 block uppercase font-semibold">
                    Need something similar?
                  </span>
                  <span className="text-sm text-slate-300">
                    Let&apos;s build a custom software solution tailored to your business needs.
                  </span>
                </div>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full sm:w-auto min-h-12 px-5 rounded-xl bg-cyan-500 hover:bg-cyan-400 active:bg-cyan-600 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors shrink-0"
                >
                  Start a Project <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Modal Footer */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono">Edigence Labs Project</span>
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-1.5 text-slate-400 hover:text-white"
                  >
                    Close
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 flex items-center gap-1.5 transition-colors"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
