import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Maximize2 } from "lucide-react";

import { codebreakersEvents } from "@/data";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo/metadata";

import PageHeader from "@/components/public/PageHeader";
import CompatibleImage from "@/components/shared/CompatibleImage";
import FilterChips from "@/components/shared/FilterChips";
import JsonLd from "@/components/shared/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Events, Hackathons & Tech Talks",
  description:
    "Explore technical events, HackVerse'26 24-hour hackathon, tech talks & sessions, and ideathon competitions organized by CodeBreakers GCEK.",
  path: "/events",
  kicker: "Hackathons & Sessions",
  keywords: [
    "CodeBreakers events",
    "GCEK hackathons",
    "HackVerse 26",
    "HackVerse GCEK",
    "Western Odisha hackathon",
    "Odisha tech events",
    "Tech Talks GCEK",
    "Ideathon GCEK",
    "Bhawanipatna hackathon",
  ],
});

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function EventsPage({ searchParams }: Props) {
  const query = await searchParams;
  const activeCategory = query.category?.trim() ?? "";

  const categories = Array.from(
    new Set(codebreakersEvents.map((event) => event.category)),
  );
  const filtered = activeCategory
    ? codebreakersEvents.filter((event) => event.category === activeCategory)
    : codebreakersEvents;

  const featured = codebreakersEvents[0]; // HackVerse'26

  const chips = [
    { label: "All", href: "/events", active: !activeCategory },
    ...categories.map((category) => ({
      label: category,
      href:
        activeCategory === category
          ? "/events"
          : `/events?category=${encodeURIComponent(category)}`,
      active: activeCategory === category,
    })),
  ];

  return (
    <div className="flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Events — ${SITE_NAME}`,
          url: `${SITE_URL}/events`,
          description:
            "Technical events, flagship HackVerse'26 hackathon, tech talks, and ideathon competitions hosted by CodeBreakers GCEK.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: codebreakersEvents.map((event, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: event.title,
              url: `${SITE_URL}/events/${event.slug}`,
            })),
          },
        }}
      />
      <PageHeader
        kicker="5+ Tracks · 50+ Contests & Talks · 500+ Participants"
        title="Events"
        glow="red"
        lead="Discover technical sessions, competitive coding leagues, ideathons, and flagship hackathons at GCE Kalahandi."
      />

      <div className="sticky top-[59px] z-[var(--z-sticky)] flex flex-wrap items-center justify-between gap-5 border-b border-border bg-nav-surface px-[clamp(1.25rem,4vw,40px)] py-4 backdrop-blur-[12px] min-[1021px]:static min-[1021px]:bg-bg min-[1021px]:backdrop-blur-none max-[720px]:static">
        <FilterChips options={chips} label="Filter events by category" />
      </div>

      {!activeCategory && featured && (
        <Link
          href={`/events/${featured.slug}`}
          className="group grid grid-cols-[minmax(0,480px)_minmax(0,1fr)] items-center border-b border-border px-[clamp(1.25rem,4vw,40px)] text-fg-strong focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 max-[900px]:grid-cols-1"
          style={{ "--accent": featured.accent } as React.CSSProperties}
        >
          <div className="relative my-6 overflow-hidden border border-border bg-surface-secondary max-[900px]:mb-0">
            <CompatibleImage
              src={featured.heroImage}
              alt={featured.title}
              width={960}
              height={540}
              sizes="(max-width: 900px) 100vw, 480px"
              priority
              className="block h-auto w-full"
            />
          </div>
          <div className="flex flex-col justify-center gap-[18px] p-[clamp(28px,3.2vw,52px)]">
            <p className="m-0 flex flex-wrap items-center gap-3 font-mono text-[11px] font-normal tracking-[0.08em] text-muted uppercase">
              <span className="bg-primary px-2.5 py-1 text-btn-primary-ink">
                {featured.badge ?? "Flagship"}
              </span>
              <span className="text-[var(--accent,var(--muted))]">
                {featured.category}
              </span>
            </p>
            <h2 className="m-0 [text-wrap:pretty] text-[clamp(30px,3.3vw,46px)] leading-[1.06] font-bold tracking-[-0.025em]">
              {featured.title}
            </h2>
            <p className="m-0 max-w-[600px] text-[16px] leading-[1.6] text-fg-secondary">
              {featured.shortDescription}
            </p>
            <dl className="mt-1.5 mb-0 flex flex-wrap gap-11">
              {featured.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="mb-[7px] font-mono text-[11px] font-normal tracking-[0.09em] text-muted uppercase">
                    {stat.label}
                  </dt>
                  <dd className="m-0 font-mono text-[13px] tracking-[0.04em] text-fg-strong">
                    {stat.value} {stat.unit}
                  </dd>
                </div>
              ))}
            </dl>
            <span className="mt-2 inline-flex items-center gap-[9px] font-mono text-[11px] font-normal tracking-[0.08em] text-danger uppercase">
              Explore {featured.title}
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          </div>
        </Link>
      )}

      <section className="px-[clamp(1.25rem,4vw,40px)] py-12">
        <h2 className="mt-0 mb-7 border-b border-border pb-[22px] font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase">
          Event Directory
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
          {filtered.map((event) => (
            <Link
              key={event.slug}
              href={`/events/${event.slug}`}
              className="group flex cursor-pointer flex-col overflow-hidden border border-border bg-surface text-left text-inherit shadow-[var(--card-lift)] transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1.5 hover:border-[var(--accent,var(--primary))] focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transition-[border-color] motion-reduce:hover:transform-none"
              style={{ "--accent": event.accent } as React.CSSProperties}
            >
              <span className="relative block w-full overflow-hidden bg-surface-secondary">
                <CompatibleImage
                  src={event.heroImage}
                  alt={event.title}
                  width={640}
                  height={400}
                  sizes="(max-width: 760px) 100vw, 340px"
                  className="block h-auto w-full"
                />
                {event.badge && (
                  <span className="absolute top-3.5 left-3.5 bg-bg px-[9px] py-1 font-mono text-[11px] font-normal tracking-[0.09em] text-fg-strong uppercase">
                    {event.badge}
                  </span>
                )}
                <span className="absolute inset-x-3.5 bottom-3.5 flex translate-y-2 items-center justify-between gap-2.5 border border-border-input bg-nav-surface px-3 py-[9px] font-mono text-[11px] font-normal tracking-[0.08em] text-fg-strong uppercase opacity-0 backdrop-blur-[6px] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100">
                  <span>View details</span>
                  <Maximize2 size={13} aria-hidden="true" />
                </span>
              </span>

              <span className="flex flex-1 flex-col gap-[9px] border-t border-border p-5">
                <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-[var(--accent,var(--muted))] uppercase">
                  {event.category}
                </span>
                <span className="[text-wrap:pretty] text-[19px] leading-[1.22] font-bold tracking-[-0.018em] text-fg-strong">
                  {event.title}
                </span>
                <span className="mt-auto flex items-center justify-between gap-2.5 font-mono text-[11px] tracking-[0.04em] text-muted-light">
                  <span>{event.subtitle}</span>
                  <span className="text-right text-muted-lighter">
                    {event.statsSummary}
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
