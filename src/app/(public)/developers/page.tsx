import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { clubLeads, coreLeads, developers } from "@/data";
import {
  EXTERNAL_PORTAL_URL,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

import PageHeader from "@/components/public/PageHeader";
import FilterChips from "@/components/shared/FilterChips";
import JsonLd from "@/components/shared/JsonLd";

import MemberRoster, {
  TEAM_FILTER_BAR_CLS,
  TEAM_JOIN_ACTION_CLS,
  TeamJoinBanner,
} from "./MemberRoster";

export const metadata: Metadata = pageMetadata({
  title: "Developers & Leadership Team",
  description:
    "Meet the executive leads, management council, and student developers behind CodeBreakers GCEK at Government College of Engineering Kalahandi.",
  path: "/developers",
  kicker: "Team Leads & Builders",
  keywords: [
    "CodeBreakers developers",
    "CodeBreakers GCEK team",
    "GCEK student developers",
    "CodeBreakers leadership",
    "GCE Kalahandi CSE developers",
    "Odisha student developers",
  ],
});

const SECTION_LINKS = [
  { label: "All", href: "/developers", active: true },
  { label: "Team Leads", href: "#leadership", active: false },
  { label: "Management", href: "#management", active: false },
  { label: "Developers", href: "#developers", active: false },
];

export default function DevelopersDirectoryPage() {
  const leadershipPeople = [...coreLeads, ...clubLeads].map((member, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "Person",
      name: member.title,
      jobTitle: member.subtitle,
      url: member.url,
      affiliation: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
  }));

  return (
    <div className="flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Developers & Leadership — ${SITE_NAME}`,
          url: `${SITE_URL}/developers`,
          description:
            "Directory of executive officers, management leads, and student developers at CodeBreakers GCEK.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: leadershipPeople,
          },
        }}
      />
      <PageHeader
        kicker={`${coreLeads.length + clubLeads.length} team leads · ${developers.length} developers`}
        title="Developers"
        glow="ember"
        lead="Meet the team leads and student developers shaping CodeBreakers at GCE Kalahandi."
      />

      <div className={TEAM_FILTER_BAR_CLS}>
        <FilterChips options={SECTION_LINKS} label="Directory sections" />
      </div>

      <MemberRoster
        groups={[
          {
            id: "leadership",
            title: "Leadership",
            blurb: "Executive officers steering CodeBreakers GCEK.",
            accent: "var(--brand-lime)",
            members: coreLeads,
          },
          {
            id: "management",
            title: "Management Teams",
            blurb: "Technical, event, website, content, and social leads.",
            accent: "var(--brand-sky)",
            members: clubLeads,
          },
          {
            id: "developers",
            title: "Developers",
            blurb: "The bright minds behind the code and campus platforms.",
            accent: "var(--brand-ember)",
            members: developers,
          },
        ]}
      />

      <TeamJoinBanner
        kicker="Join the team"
        title="Want to build with us?"
        lead="We're always looking for passionate developers to join CodeBreakers."
        action={
          <a
            href={EXTERNAL_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={TEAM_JOIN_ACTION_CLS}
          >
            Get Started
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        }
      />
    </div>
  );
}
