import type { MetadataRoute } from "next";

import { LEGAL_DOCUMENTS } from "@/data/legal";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/seo/metadata";

const REDIRECTED_LEGAL_SLUGS = new Set([
  "privacy-policy",
  "terms-and-conditions",
]);

const SITE_LAST_UPDATED = new Date("2026-12-08T00:00:00.000Z");
const LEGAL_LAST_UPDATED = new Date("2026-12-05T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/developers`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/events`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    {
      url: `${SITE_URL}/events/hackverse`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/events/sessions`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/events/ideathon`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/legal`,
      lastModified: LEGAL_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...LEGAL_DOCUMENTS.filter(
      (doc) => !REDIRECTED_LEGAL_SLUGS.has(doc.slug),
    ).map((doc) => ({
      url: `${SITE_URL}/legal/${doc.slug}`,
      lastModified: new Date(doc.lastUpdated),
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
    {
      url: `${SITE_URL}/privacy`,
      lastModified: LEGAL_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: LEGAL_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
