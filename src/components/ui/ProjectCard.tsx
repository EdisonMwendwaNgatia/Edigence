import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ProjectItem } from "@/data/projects";
import { ExternalLink, ChevronRight } from "lucide-react";

type ProjectWithImage = ProjectItem & { image?: string | StaticImageData };

interface ProjectCardProps {
  project: ProjectWithImage;
}

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-neutral-400">
    {children}
  </span>
);

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const initial = project.title.trim().charAt(0).toUpperCase();

  return (
      <article className="group flex flex-col rounded-3xl border border-white/8 bg-white/2 p-2 transition-colors duration-300 hover:border-white/20">
        {/* Visual: project image if provided, otherwise a glossy tile */}
        <div
          className="relative flex h-44 items-center justify-center overflow-hidden rounded-[1.25rem] sm:h-48"
          style={{
            background:
              "radial-gradient(120% 90% at 85% 0%, rgba(255,255,255,0.09), transparent 60%), linear-gradient(180deg, #0f1012, #09090a)",
          }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <>
              <div className="pointer-events-none absolute bottom-6 h-5 w-28 rounded-full bg-black/80 blur-xl" />
              <div
                className="relative flex h-20 w-20 rotate-12 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105"
                style={{
                  background:
                    "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.22), rgba(255,255,255,0) 40%), linear-gradient(145deg, #2a2d33, #0c0d10 65%, #050506)",
                  boxShadow: "inset 0 0 18px rgba(255,255,255,0.05)",
                }}
              >
                <span className="-rotate-12 text-3xl font-light text-white/85 transition-transform duration-500 group-hover:-rotate-6">
                  {initial}
                </span>
              </div>
            </>
          )}

          {project.isPrototype && (
            <span className="absolute left-4 top-4 rounded-full border border-white/12 bg-black/40 px-3 py-1 text-[11px] text-neutral-300 backdrop-blur">
              Prototype
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5">
          <div className="flex items-center justify-between gap-3 text-xs text-neutral-500">
            <span>{project.category}</span>
            {!project.isPrototype && project.yearCompleted ? (
              <span>{project.yearCompleted}</span>
            ) : null}
          </div>

          <h3 className="mt-3 text-xl font-light tracking-tight text-white">{project.title}</h3>
          {project.client && <p className="mt-0.5 text-xs text-neutral-500">{project.client}</p>}

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-400">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag, idx) => (
              <Tag key={idx}>{tag}</Tag>
            ))}
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 pt-6">
            <div className="text-xs text-neutral-500">
              Starting from
              <span className="mt-0.5 block text-sm text-white">{project.startingPrice}</span>
            </div>

            <div className="flex items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm text-sm text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Live
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View details
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
  );
};
