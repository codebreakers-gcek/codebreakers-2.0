import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Database,
  Heart,
} from "lucide-react";

import { getProjectBySlug, projects } from "@/data/projects";
import {
  breadcrumbJsonLd,
  ogImage,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

import { IconGithub } from "@/components/shared/Icons";
import JsonLd from "@/components/shared/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const cleanTitle = project.title.replace("\n", " ");
  return pageMetadata({
    title: cleanTitle,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: ogImage(cleanTitle, {
      kicker: project.label,
      meta: `cbgcek.dev/projects/${project.slug}`,
    }),
    keywords: [cleanTitle, project.label, ...project.tags],
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projects.length - 1
      ? projects[currentIdx + 1]
      : null;

  const cleanTitle = project.title.replace("\n", " ");

  return (
    <div className="flex flex-col bg-bg text-fg-strong">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: cleanTitle,
            description: project.description,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            url: `${SITE_URL}/projects/${project.slug}`,
            image: project.image,
            keywords: project.tags.join(", "),
            author: {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
            },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: cleanTitle, path: `/projects/${project.slug}` },
          ]),
        ]}
      />
      {/* Hero Banner: natural original aspect on mobile, 90svh full-bleed on desktop */}
      <section className="relative w-full border-b border-border bg-bg">
        {/* Mobile: uncropped original proportions without forced viewport height */}
        <div className="relative w-full bg-[#070b14] md:hidden">
          <Image
            src={project.image}
            alt={cleanTitle}
            width={1600}
            height={900}
            unoptimized
            priority
            sizes="100vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Desktop: full-bleed 90svh hero unchanged */}
        <div className="relative hidden h-[90svh] min-h-[460px] w-full overflow-hidden bg-[#070b14] md:block">
          <Image
            src={project.image}
            alt={cleanTitle}
            fill
            unoptimized
            priority
            className="object-cover object-top"
            sizes="100vw"
          />

          {/* Compact dark lower vignette so text blends with image with zero white wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-black/90 via-black/45 to-transparent"
          />
        </div>

        {/* Shared Breadcrumb + Title lockup: below image on mobile, blended over hero on desktop */}
        <div className="mx-auto max-w-[780px] px-[clamp(1.25rem,4vw,40px)] py-6 md:absolute md:inset-x-0 md:bottom-9 md:z-20 md:py-0">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-fg-secondary uppercase transition-colors hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 md:text-white/80 md:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All projects</span>
              </Link>
              <span
                className="text-muted-lighter md:text-white/35"
                aria-hidden="true"
              >
                /
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase md:text-[#38bdf8]">
                {project.id} · {project.label}
              </span>
            </div>
            <h1 className="m-0 font-display text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[0.9] font-bold tracking-[0.03em] text-fg-strong uppercase md:text-white md:drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
              {cleanTitle}
              <span className="text-primary md:text-[#38bdf8]">_</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Main Centered Editorial Column */}
      <article className="mx-auto flex w-full max-w-[780px] flex-col gap-12 px-[clamp(1.25rem,4vw,40px)] pt-12 pb-16">
        {/* Summary + Optional Live & GitHub Actions */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 text-[15.5px] leading-[1.72] text-fg-secondary">
            {project.overview.map((paragraph, idx) => (
              <p key={idx} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>

          {(project.link || project.github) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-btn-primary bg-btn-primary px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-btn-primary-ink uppercase transition-colors hover:border-btn-primary-hover hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  Live Project
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-input bg-surface px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] text-fg-strong uppercase transition-colors hover:border-primary hover:bg-surface-hover hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  <IconGithub className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub Source
                </a>
              )}
            </div>
          )}
        </section>

        <section className="flex flex-col gap-4 border-t border-border pt-10">
          <h2 className="m-0 font-mono text-[12px] font-semibold tracking-[0.16em] text-fg-strong uppercase">
            Goals
          </h2>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] leading-[1.7] text-fg-secondary">
            {project.goals.map((goal) => (
              <li key={goal} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-[0.65em] inline-block size-1.5 flex-none rounded-full bg-primary"
                />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Architecture Diagram */}
        <section className="flex flex-col gap-4 border-t border-border pt-10">
          <h2 className="m-0 font-mono text-[12px] font-semibold tracking-[0.16em] text-fg-strong uppercase">
            Architecture
          </h2>

          <div className="border border-border bg-surface p-6">
            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-[1fr_auto_1fr]">
              {/* Client Node */}
              <div className="flex flex-col justify-between gap-3 rounded-[8px] border border-primary/40 bg-primary-alpha/35 p-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
                    Client Layer
                  </span>
                  <h3 className="mt-1 mb-1 font-display text-[1.45rem] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase">
                    {project.architecture.client.name}
                  </h3>
                  <p className="m-0 text-[12.5px] leading-snug text-fg-secondary">
                    {project.architecture.client.detail}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 pt-2">
                  {project.architecture.client.modules.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-[5px] border border-border-input bg-surface px-2.5 py-1.5 text-center font-mono text-[10.5px] tracking-[0.06em] text-fg-strong uppercase"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sync Arrow Connector */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center md:flex-col md:gap-1"
              >
                <span className="hidden h-px w-5 border-t border-dashed border-primary/70 md:hidden" />
                <span className="rounded-full border border-border-input bg-surface-secondary px-2.5 py-1 font-mono text-[9.5px] tracking-[0.1em] text-primary uppercase">
                  API / Sync
                </span>
              </div>

              {/* Backend Node */}
              <div className="flex flex-col justify-between gap-3 rounded-[8px] border border-brand-violet/45 bg-surface-secondary p-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-brand-violet uppercase">
                    Service Layer
                  </span>
                  <h3 className="mt-1 mb-1 font-display text-[1.45rem] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase">
                    {project.architecture.backend.name}
                  </h3>
                  <p className="m-0 text-[12.5px] leading-snug text-fg-secondary">
                    {project.architecture.backend.detail}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 pt-2">
                  {project.architecture.backend.modules.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-[5px] border border-border-input bg-surface px-2.5 py-1.5 text-center font-mono text-[10.5px] tracking-[0.06em] text-fg-strong uppercase"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Storage / Infra strip */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 border-t border-dashed border-border-input pt-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
                <Database
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                Data &amp; Infra:
              </span>
              {project.architecture.storage.map((store) => (
                <span
                  key={store}
                  className="rounded-[5px] border border-border-input bg-surface-secondary px-2.5 py-1 font-mono text-[11px] font-medium text-fg-strong"
                >
                  {store}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack List */}
        <section className="flex flex-col gap-4 border-t border-border pt-10">
          <h2 className="m-0 font-mono text-[12px] font-semibold tracking-[0.16em] text-fg-strong uppercase">
            Tech Stack
          </h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
            {project.tags.map((tech) => (
              <li
                key={tech}
                className="flex items-center gap-2.5 font-mono text-[13.5px] text-fg-secondary"
              >
                <span
                  aria-hidden="true"
                  className="inline-block size-1.5 flex-none rounded-full bg-primary"
                />
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-4 border-t border-border pt-10">
          <h2 className="m-0 font-mono text-[12px] font-semibold tracking-[0.16em] text-fg-strong uppercase">
            Technology Summary
          </h2>
          <div className="overflow-x-auto border border-border bg-surface">
            <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-border bg-surface-secondary font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  <th className="px-3 py-3 font-medium">Area</th>
                  <th className="px-3 py-3 font-medium">Technologies</th>
                  <th className="px-3 py-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody>
                {project.technologySummary.map((row) => (
                  <tr
                    key={row.area}
                    className="border-b border-border last:border-0"
                  >
                    <th className="px-3 py-3 font-semibold text-fg-strong">
                      {row.area}
                    </th>
                    <td className="px-3 py-3 text-fg-secondary">
                      {row.technologies}
                    </td>
                    <td className="px-3 py-3 text-fg-secondary">{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Contributors List ("MADE WITH ♥ BY:") */}
        <section className="flex flex-col gap-5 border-t border-border pt-10">
          <h2 className="m-0 inline-flex items-center gap-2 font-display text-[1.4rem] font-bold tracking-[0.06em] text-fg-strong uppercase">
            <span>Made with</span>
            <Heart
              className="h-4 w-4 fill-danger text-danger"
              aria-hidden="true"
            />
            <span>by:</span>
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {project.contributors.map((person) => (
              <a
                key={`${person.handle}-${person.name}`}
                href={person.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2.5 rounded-[10px] border border-border bg-surface p-3.5 text-center transition-colors duration-150 hover:border-primary/60 hover:bg-surface-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <div className="relative size-[100px] overflow-hidden rounded-full border border-border-input bg-surface-secondary">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-250 group-hover:scale-105"
                    sizes="68px"
                  />
                </div>
                <div className="w-full min-w-0">
                  <p className="m-0 truncate text-[12.5px] font-semibold text-fg-strong group-hover:text-primary">
                    {person.name}
                  </p>
                  <p className="mt-0.5 mb-0 truncate font-mono text-[10px] tracking-[0.06em] text-muted uppercase">
                    {person.role}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="border-t border-border pt-10">
          <h2 className="mb-3 font-mono text-[12px] font-semibold tracking-[0.16em] text-fg-strong uppercase">
            Summary
          </h2>
          <p className="m-0 text-[14px] leading-[1.7] text-fg-secondary">
            {project.summary}
          </p>
        </section>

        {/* Previous / Next Project Switcher */}
        <nav
          aria-label="Project navigation"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-fg-secondary uppercase transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {prevProject.id} · {prevProject.title.replace("\n", " ")}
              </span>
            </Link>
          ) : (
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-fg-secondary uppercase transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-fg-strong uppercase transition-colors hover:text-primary"
            >
              <span>
                {nextProject.id} · {nextProject.title.replace("\n", " ")}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
