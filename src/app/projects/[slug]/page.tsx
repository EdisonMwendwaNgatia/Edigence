import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { TechStack } from "@/components/projects/TechStack";
import { ProjectHeroImage } from "@/components/projects/ProjectHeroImage";
import { ParallaxHero } from "@/components/ui/ParallaxHero";
import { Parallax } from "@/components/ui/Parallax";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} Case Study | Edigence Labs`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];
  if (!project) notFound();

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const hasNext = next && next.slug !== project.slug;

  return (
    <div className="bg-[#070707] text-white">
      {/* ── Header + Built with ──────────────────────── */}
      {/* ParallaxHero supplies the drifting light and ghost word behind the content */}
      <ParallaxHero
        ghost={project.title.split(" ")[0]}
        className="pb-16 pt-28 sm:pb-20 sm:pt-36"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mt-12 grid grid-cols-1 gap-8 sm:mt-16 lg:grid-cols-12 lg:items-end lg:gap-12">
            {/* Title and description columns travel at different speeds */}
            <Parallax distance={14} className="lg:col-span-8">
              <p className="text-xs text-neutral-500">
                {project.category}
                {project.client ? `, ${project.client}` : ""}
                {project.isPrototype ? ", prototype" : ""}
              </p>
              <h1 className="mt-4 text-4xl font-light leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                {project.title}
              </h1>
            </Parallax>

            <Parallax distance={36} className="lg:col-span-4">
              <p className="max-w-md text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
                {project.shortDescription}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href={`/contact?project=${project.slug}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Discuss a similar project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm text-sm text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Visit live project
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Parallax>
          </div>

          {/* Built with: real logos, straight under the title */}
          <div className="mt-14 sm:mt-16">
            <h2 className="mb-4 text-xs text-neutral-500">Built with</h2>
            <TechStack tags={project.tags} />
          </div>
        </div>
      </ParallaxHero>

      {/* ── Hero image ───────────────────────────────── */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProjectHeroImage
          src={project.image}
          alt={`${project.title} project preview`}
          initial={project.title.trim().charAt(0).toUpperCase()}
        />
      </div>

      {/* ── Overview + facts ─────────────────────────── */}
      <section className="mt-20 overflow-x-clip border-t border-white/8 py-16 sm:mt-24 lg:py-24">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-8">
            <h2 className="text-xs text-neutral-500">Overview</h2>
            <p className="mt-5 text-xl font-light leading-relaxed text-neutral-200 sm:text-2xl">
              {project.fullDescription}
            </p>
          </div>

          {/* Facts drift against the paragraph */}
          <Parallax distance={30} className="lg:col-span-4 lg:self-start">
            <dl className="divide-y divide-white/8 border-y border-white/8">
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-xs text-neutral-500">Project type</dt>
                <dd className="text-right text-sm text-neutral-200">{project.category}</dd>
              </div>
              {project.client && (
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-xs text-neutral-500">Client</dt>
                  <dd className="text-right text-sm text-neutral-200">{project.client}</dd>
                </div>
              )}
              {project.yearCompleted && (
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-xs text-neutral-500">Year</dt>
                  <dd className="text-right text-sm text-neutral-200">{project.yearCompleted}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-xs text-neutral-500">Starting from</dt>
                <dd className="text-right text-base text-white">{project.startingPrice}</dd>
              </div>
            </dl>
          </Parallax>
        </div>
      </section>

      {/* ── Challenge and solution: staggered ────────── */}
      {(project.challenge || project.solution) && (
        <section className="overflow-hidden border-t border-white/8 py-16 lg:py-24">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 md:grid-cols-2 lg:gap-20 lg:px-8">
            {project.challenge && (
              <Parallax distance={14}>
                <h2 className="text-xs text-neutral-500">The challenge</h2>
                <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                  {project.challenge}
                </p>
              </Parallax>
            )}
            {project.solution && (
              <Parallax distance={44} className="md:mt-20">
                <h2 className="text-xs text-neutral-500">What we built</h2>
                <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                  {project.solution}
                </p>
              </Parallax>
            )}
          </div>
        </section>
      )}

      {/* ── Key features ─────────────────────────────── */}
      <section className="border-t border-white/8 py-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-light tracking-tight sm:text-4xl lg:sticky lg:top-32">
              Key features
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 border-t border-white/8 py-5 text-sm leading-relaxed text-neutral-300"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Closing: CTA + next project ──────────────── */}
      <section className="overflow-hidden border-t border-white/8 py-16 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Parallax distance={18}>
            <div
              className="flex flex-col gap-6 rounded-3xl border border-white/8 p-8 sm:p-10 md:flex-row md:items-center md:justify-between"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.012))",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <div>
                <h2 className="text-2xl font-light tracking-tight sm:text-3xl">
                  Need something similar?
                </h2>
                <p className="mt-2 max-w-md text-sm text-neutral-400">
                  Tell us about your business and we&apos;ll scope it with you.
                </p>
              </div>
              <Link
                href={`/contact?project=${project.slug}`}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Parallax>

          {hasNext && (
            <Link
              href={`/projects/${next.slug}`}
              className="group mt-12 flex items-end justify-between gap-6 border-t border-white/8 pt-10 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
            >
              <span>
                <span className="block text-xs text-neutral-500">Next project</span>
                <span className="mt-3 block text-3xl font-light tracking-tight text-neutral-300 transition-colors group-hover:text-white sm:text-5xl">
                  {next.title}
                </span>
              </span>
              <ArrowRight className="mb-1 h-7 w-7 shrink-0 text-neutral-600 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white sm:h-9 sm:w-9" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
