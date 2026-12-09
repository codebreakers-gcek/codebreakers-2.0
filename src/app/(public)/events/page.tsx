import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { codebreakersEvents } from "@/data";
import {
  EXTERNAL_PORTAL_URL,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

import ScrollStage from "@/components/events/ScrollStage";
import PageHeader from "@/components/public/PageHeader";
import CompatibleImage from "@/components/shared/CompatibleImage";
import FilterChips from "@/components/shared/FilterChips";
import JsonLd from "@/components/shared/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Events, Hackathons & Tech Talks",
  description:
    "Explore technical events, HackVerse'26 24-hour hackathon, tech talks & sessions, and INNOVATE-X competitions organized by CodeBreakers GCEK.",
  path: "/events",
  kicker: "Hackathons & Sessions",
  keywords: [
    "CodeBreakers events",
    "GCEK hackathons",
    "HackVerse 26",
    "HackVerse GCEK",
    "INNOVATE-X",
    "INNOVATE-X GCEK",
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
  const eventCount = String(codebreakersEvents.length).padStart(2, "0");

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

      {/* Remount on filter change so the scroll choreography re-binds */}
      <ScrollStage key={activeCategory || "all"}>
        {/* Shared archive header — same treatment as /developers */}
        <PageHeader
          kicker={`${eventCount} programmes · ${String(categories.length).padStart(2, "0")} tracks · 500+ participants`}
          title="Events"
          lead="A running record of every hackathon, tech talk, and pitch night we run — from Western Odisha's flagship 24-hour sprint to hands-on learning sessions. Pick a programme and dive into the full briefing."
          glow="sky"
        />

        {/* ══════════════════ FLAGSHIP SPOTLIGHT ══════════════════ */}
        {!activeCategory && featured && (
          <section
            className="w-full px-[clamp(1.25rem,4vw,40px)] pt-[clamp(36px,4.5vw,60px)]"
            aria-label={`Featured event: ${featured.title}`}
            style={{ "--accent": featured.accent } as React.CSSProperties}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-mono text-[10px] font-normal tracking-[0.2em] text-[var(--accent)] uppercase">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[var(--accent)] motion-safe:animate-[breathe_2.8s_ease-in-out_infinite]"
                />
                Spotlight · Flagship programme
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-muted-lighter uppercase">
                01 / {eventCount}
              </span>
            </div>

            <Link
              href={`/events/${featured.slug}`}
              className="group relative grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center overflow-hidden border border-border bg-surface focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 max-[960px]:grid-cols-1"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <div
                data-media-reveal
                className="relative w-full overflow-hidden border-r border-border bg-surface-secondary max-[960px]:border-r-0 max-[960px]:border-b"
              >
                <CompatibleImage
                  src={featured.heroImage}
                  alt={featured.title}
                  width={1200}
                  height={800}
                  sizes="(max-width: 960px) 100vw, 58vw"
                  priority
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                />
                <span className="absolute right-4 bottom-4 border border-white/25 bg-black/55 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] text-white/90 uppercase backdrop-blur-sm">
                  {featured.category}
                </span>
              </div>

              <div className="flex flex-col justify-center gap-5 p-[clamp(24px,3.2vw,48px)]">
                <div data-rise>
                  <p className="m-0 font-mono text-[10px] font-normal tracking-[0.18em] text-muted uppercase">
                    {featured.statusLabel} · {featured.subtitle}
                  </p>
                  <h2 className="mt-3 mb-0 py-0.5 font-display text-[clamp(34px,4vw,56px)] leading-[0.96] font-bold tracking-[0.02em] text-fg-strong uppercase transition-colors duration-300 group-hover:text-[var(--accent)]">
                    {featured.title}
                  </h2>
                </div>

                <p
                  data-rise
                  className="m-0 max-w-[560px] text-[14.5px] leading-[1.68] text-fg-secondary"
                >
                  {featured.shortDescription}
                </p>

                <dl
                  data-rise
                  className="m-0 grid grid-cols-3 border-y border-border"
                >
                  {featured.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="border-r border-border-light px-4 py-4 first:pl-0 last:border-r-0 last:pr-0"
                    >
                      <dt className="mb-1.5 font-mono text-[9px] font-normal tracking-[0.14em] text-muted uppercase">
                        {stat.label}
                      </dt>
                      <dd className="m-0 flex items-baseline gap-1.5 font-display text-[clamp(22px,2.2vw,30px)] leading-none font-bold tracking-[0.02em] text-fg-strong">
                        {stat.value}
                        <span className="font-mono text-[8.5px] tracking-[0.12em] text-[var(--accent)]">
                          {stat.unit}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div data-rise className="flex flex-wrap gap-2">
                  {featured.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="border border-border-light px-2.5 py-1 font-mono text-[9.5px] tracking-[0.1em] text-fg-secondary uppercase"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <span className="mt-1 inline-flex items-center gap-3 font-mono text-[10.5px] font-normal tracking-[0.16em] text-[var(--accent)] uppercase">
                  View event details
                  <span className="grid size-8 place-items-center border border-[var(--accent)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-btn-primary-ink">
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </span>
              </div>
            </Link>
          </section>
        )}

        {/* ══════════════════ DIRECTORY ══════════════════ */}
        <section
          id="directory"
          className="w-full scroll-mt-[144px] px-[clamp(1.25rem,4vw,40px)] pt-[clamp(48px,6vw,84px)] pb-[clamp(44px,5.5vw,76px)]"
          aria-labelledby="event-directory-title"
        >
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
            <div>
              <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-primary uppercase">
                Event directory
              </p>
              <h2
                id="event-directory-title"
                data-wipe
                className="m-0 py-1 font-display text-[clamp(38px,5vw,64px)] leading-[0.98] font-bold tracking-[0.02em] text-fg-strong uppercase"
              >
                {activeCategory || "All programmes"}
              </h2>
            </div>
            <p className="m-0 max-w-[360px] text-[13.5px] leading-[1.65] text-fg-secondary">
              {activeCategory
                ? `Showing every event filed under ${activeCategory.toLowerCase()}.`
                : "Hackathons, knowledge series, and innovation sprints — each with its own spec sheet and archive."}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event, index) => (
              <Link
                key={event.slug}
                href={`/events/${event.slug}`}
                data-rise
                className="group relative flex h-full flex-col overflow-hidden border border-border bg-surface transition-[border-color,background-color] duration-300 hover:border-[var(--accent)]/60 hover:bg-surface-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                style={{ "--accent": event.accent } as React.CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                {/* Large, clear original-proportion image — no hover animation on image */}
                <div
                  data-media-reveal
                  className="relative w-full overflow-hidden border-b border-border bg-surface-secondary"
                >
                  <CompatibleImage
                    src={event.heroImage}
                    alt={event.title}
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="block h-auto w-full"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-normal tracking-[0.14em] uppercase">
                    <span className="text-[var(--accent)]">
                      {event.category}
                    </span>
                    <span className="text-muted-lighter transition-colors duration-300 group-hover:text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-1.5 mb-0 font-mono text-[9.5px] tracking-[0.12em] text-muted-light uppercase">
                    {event.subtitle}
                  </p>

                  <h3 className="mt-3 mb-0 py-0.5 font-display text-[clamp(26px,2.2vw,34px)] leading-[0.96] font-bold tracking-[0.02em] text-fg-strong uppercase transition-colors duration-300 group-hover:text-[var(--accent)]">
                    {event.title}
                  </h3>

                  <p className="mt-3 mb-6 line-clamp-3 text-[13.5px] leading-[1.6] text-fg-secondary">
                    {event.shortDescription}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-border-light pt-5">
                    <div>
                      <span className="block font-mono text-[10.5px] tracking-[0.08em] text-fg-strong">
                        {event.statsSummary}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] tracking-[0.14em] text-muted-lighter uppercase">
                        Explore event
                      </span>
                    </div>
                    <span className="grid size-10 place-items-center border border-border-input text-fg-strong transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-btn-primary-ink">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="m-0 border-b border-border py-16 text-center font-mono text-[12px] tracking-[0.12em] text-muted uppercase">
              No programmes filed under this category yet.
            </p>
          )}
        </section>

        {/* ══════════════════ CLOSING CTA ══════════════════ */}
        <section className="relative overflow-hidden border-t border-border bg-surface">
          <div
            aria-hidden="true"
            data-parallax="12"
            className="pointer-events-none absolute -top-[180px] -right-[140px] size-[520px] rounded-full opacity-70 blur-[80px] light:opacity-35"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--brand-sky) 38%, transparent) 0%, color-mix(in srgb, var(--brand-violet) 22%, transparent) 50%, transparent 72%)",
            }}
          />
          <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-10 px-[clamp(1.25rem,4vw,40px)] py-[clamp(48px,6.5vw,84px)] max-[900px]:grid-cols-1">
            <div>
              <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-brand-sky uppercase">
                Next chapter
              </p>
              <h2
                data-wipe
                className="m-0 max-w-[820px] py-1 font-display text-[clamp(36px,5vw,70px)] leading-[0.98] font-bold tracking-[0.02em] text-fg-strong uppercase"
              >
                Build with us at the next event.
              </h2>
              <p className="mt-5 mb-0 max-w-[540px] text-[14.5px] leading-[1.7] text-fg-secondary">
                Registration, submissions, and announcements all run through
                the CodeBreakers member portal. Create an account to be first
                in line.
              </p>
            </div>
            <div className="flex w-full max-w-[300px] flex-col gap-3 max-[900px]:max-w-none">
              <a
                href={EXTERNAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 bg-btn-primary px-6 py-4 text-[14px] font-bold text-btn-primary-ink transition-colors hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                Open member portal
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-between gap-3 border border-border-input px-6 py-4 text-[13.5px] font-semibold text-fg-strong transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                Talk to the club
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </ScrollStage>
    </div>
  );
}
