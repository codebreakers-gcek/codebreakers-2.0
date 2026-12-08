import type { Metadata } from "next";

import { projects } from "@/data/projects";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo/metadata";

import PageHeader from "@/components/public/PageHeader";
import ProjectsShowcase from "@/components/public/ProjectsShowcase";
import FilterChips from "@/components/shared/FilterChips";
import JsonLd from "@/components/shared/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Explore the CodeBreakers public website and student development platform, built for the GCEK community.",
  path: "/projects",
  kicker: "Open Source & Platforms",
  keywords: [
    "CodeBreakers projects",
    "CodeBreakers official website",
    "GCEK projects",
    "CodeBreakers student platform",
    "GCE Kalahandi open source",
  ],
});

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProjectsPage({ searchParams }: Props) {
  const query = await searchParams;
  const activeCategory = query.category?.trim() ?? "";

  const categories = Array.from(new Set(projects.map((p) => p.label)));
  const filtered = activeCategory
    ? projects.filter((p) => p.label === activeCategory)
    : projects;

  const chips = [
    { label: "All", href: "/projects", active: !activeCategory },
    ...categories.map((category) => ({
      label: category,
      href:
        activeCategory === category
          ? "/projects"
          : `/projects?category=${encodeURIComponent(category)}`,
      active: activeCategory === category,
    })),
  ];

  return (
    <div className="flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Projects — ${SITE_NAME}`,
          url: `${SITE_URL}/projects`,
          description:
            "Open-source platforms and student-built software projects by CodeBreakers GCEK.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((project, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: project.title.replace("\n", " "),
              url: `${SITE_URL}/projects/${project.slug}`,
            })),
          },
        }}
      />
      <PageHeader
        kicker={`${projects.length} Featured Projects`}
        title="Projects"
        glow="sky"
        lead="Explore the public website and student platform built for the CodeBreakers GCEK community."
      />

      <ProjectsShowcase key={activeCategory || "all"} items={filtered} />
    </div>
  );
}
