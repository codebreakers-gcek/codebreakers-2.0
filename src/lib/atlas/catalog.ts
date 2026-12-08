import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  Cpu,
  ExternalLink,
  FolderGit2,
  HelpCircle,
  Home,
  Info,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  UsersRound,
} from "lucide-react";

import {
  CLUB_FAQS,
  clubLeads,
  codebreakersEvents,
  coreLeads,
  developers,
  projects,
  TECHNICAL_DOMAINS,
} from "@/data";
import { LEGAL_DOCUMENTS } from "@/data/legal";
import type { AtlasResult } from "@/lib/atlas/types";
import {
  EXTERNAL_HACKVERSE_URL,
  EXTERNAL_PORTAL_URL,
} from "@/lib/seo/metadata";

export type AtlasCatalogItem = AtlasResult & { icon: LucideIcon };

const PUBLIC_ROUTES: AtlasCatalogItem[] = [
  ["home", "Home", "/", Home, "CodeBreakers GCEK homepage"],
  ["about", "About Us", "/about-us", Info, "Story, milestones, and faculty patrons"],
  ["events", "Events", "/events", CalendarDays, "Hackathons, workshops, and coding leagues"],
  ["projects", "Projects", "/projects", FolderGit2, "Campus portals, platforms, and open-source student builds"],
  ["developers", "Developers", "/developers", UsersRound, "Team leads and student developers directory"],
  ["contact", "Contact Us", "/contact", Mail, "Campus address, email, and social channels"],
  ["legal", "Legal & Compliance Center", "/legal", ShieldCheck, "Policies, DPDP notices, consent controls, and grievance desk"],
  ["privacy", "Privacy Policy", "/privacy", ShieldCheck, "CodeBreakers GCEK privacy policy"],
  ["terms", "Terms & Conditions", "/terms", ShieldCheck, "Constitution and club policy manual"],
].map(([id, title, href, icon, description]) => ({
  id: String(id),
  kind: "route",
  title: String(title),
  href: String(href),
  icon: icon as LucideIcon,
  description: String(description),
  matchReason: "Site route",
  score: 65,
}));

const EXTERNAL_LINKS: AtlasCatalogItem[] = [
  {
    id: "portal",
    kind: "route",
    title: "Member Portal (External App)",
    href: EXTERNAL_PORTAL_URL,
    icon: ExternalLink,
    description: "Sign in to the external CodeBreakers GCEK member dashboard.",
    matchReason: "External app",
    score: 64,
    actions: [{ label: "Open portal", href: EXTERNAL_PORTAL_URL, external: true }],
  },
  {
    id: "hackverse-portal",
    kind: "route",
    title: "HackVerse'26 Portal",
    href: EXTERNAL_HACKVERSE_URL,
    icon: ExternalLink,
    description: "Official HackVerse'26 hackathon registration and problem statements.",
    matchReason: "External portal",
    score: 64,
    actions: [{ label: "Open HackVerse", href: EXTERNAL_HACKVERSE_URL, external: true }],
  },
];

export function atlasCatalog(options: {
  theme: "light" | "dark";
}): AtlasCatalogItem[] {
  const events: AtlasCatalogItem[] = codebreakersEvents.map((event) => ({
    id: event.slug,
    kind: "event",
    title: event.title,
    href: `/events/${event.slug}`,
    description: event.shortDescription,
    status: event.badge ?? event.category,
    tags: event.highlights,
    matchReason: event.subtitle,
    score: 80,
    icon: CalendarDays,
  }));

  const domains: AtlasCatalogItem[] = TECHNICAL_DOMAINS.map((domain) => ({
    id: domain.id,
    kind: "domain",
    title: domain.name,
    href: "/#domains",
    description: domain.description,
    matchReason: `Domain ${domain.index}`,
    score: 70,
    icon: Cpu,
  }));

  const seenPeople = new Set<string>();
  const team: AtlasCatalogItem[] = [
    ...coreLeads.map((m) => ({ ...m, group: "Executive Council", href: "/developers#leadership" })),
    ...clubLeads.map((m) => ({ ...m, group: "Management Team", href: "/developers#management" })),
    ...developers.map((m) => ({ ...m, subtitle: "Developer", group: "Developers", href: "/developers#developers" })),
  ]
    .filter((person) => {
      const key = person.title.toLowerCase();
      if (seenPeople.has(key)) return false;
      seenPeople.add(key);
      return true;
    })
    .map((person) => ({
      id: person.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      kind: "team",
      title: person.title,
      href: person.href,
      description: `${person.subtitle ?? "Developer"} (${person.handle})`,
      tags: [person.group],
      matchReason: person.group,
      score: 68,
      icon: UsersRound,
    }));

  const faqs: AtlasCatalogItem[] = CLUB_FAQS.map((faq) => ({
    id: faq.id,
    kind: "faq",
    title: faq.question,
    href: "/#faq",
    description: faq.answer,
    matchReason: "FAQ",
    score: 58,
    icon: HelpCircle,
  }));

  const commands: AtlasCatalogItem[] = [
    {
      id: "toggle-theme",
      kind: "command",
      title: `Use ${options.theme === "dark" ? "light" : "dark"} theme`,
      description: "Switch between dark and light editorial theme",
      matchReason: "Site command",
      score: 55,
      icon: options.theme === "dark" ? Sun : Moon,
      actions: [{ label: "Run", command: "toggle-theme" }],
    },
  ];

  const legalDocs: AtlasCatalogItem[] = LEGAL_DOCUMENTS.map((doc) => ({
    id: `legal-${doc.slug}`,
    kind: "route",
    title: doc.title,
    href: `/legal/${doc.slug}`,
    description: doc.description,
    status: doc.category,
    matchReason: "Legal policy",
    score: 56,
    icon: ShieldCheck,
  }));

  const projectItems: AtlasCatalogItem[] = projects.map((project) => ({
    id: `project-${project.slug}`,
    kind: "route",
    title: project.title.replace("\n", " "),
    href: `/projects/${project.slug}`,
    description: project.description,
    status: project.label,
    tags: project.tags,
    matchReason: `Project ${project.id}`,
    score: 76,
    icon: FolderGit2,
  }));

  return [
    ...PUBLIC_ROUTES,
    ...projectItems,
    ...legalDocs,
    ...EXTERNAL_LINKS,
    ...events,
    ...domains,
    ...team,
    ...faqs,
    ...commands,
  ];
}
