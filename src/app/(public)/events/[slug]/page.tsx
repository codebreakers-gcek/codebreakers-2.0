import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import { codebreakersEvents, getEventBySlug } from "@/data";
import {
  breadcrumbJsonLd,
  CLUB_EMAIL,
  ogImage,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo/metadata";

import BackLink from "@/components/shared/BackLink";
import CompatibleImage from "@/components/shared/CompatibleImage";
import JsonLd from "@/components/shared/JsonLd";
import HorizontalGallery from "@/components/events/HorizontalGallery";
import ScrollStage from "@/components/events/ScrollStage";

import EventActions from "./EventActions";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return codebreakersEvents.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};
  return pageMetadata({
    title: `${event.title} — ${event.subtitle}`,
    description: event.shortDescription,
    path: `/events/${event.slug}`,
    image: ogImage(event.title, {
      kicker: event.subtitle,
      meta: `cbgcek.dev/events/${event.slug}`,
    }),
    keywords: [
      event.title,
      event.subtitle,
      event.category,
      `${event.title} GCEK`,
      `${event.title} CodeBreakers`,
      "GCEK event",
      "Bhawanipatna tech event",
      "Odisha hackathon",
    ],
  });
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const related = codebreakersEvents
    .filter((item) => item.slug !== event.slug)
    .slice(0, 3);

  return (
    <div
      className="flex flex-col"
      style={{ "--accent": event.accent } as React.CSSProperties}
    >
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: `${event.title} — ${event.subtitle}`,
            description: event.shortDescription,
            primaryImageOfPage: event.heroImage,
            url: `${SITE_URL}/events/${event.slug}`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            about: {
              "@type": "Thing",
              name: event.title,
              description: event.shortDescription,
            },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Events", path: "/events" },
            { name: event.title, path: `/events/${event.slug}` },
          ]),
        ]}
      />

      <ScrollStage>
        {/* ══════════════════ HERO ══════════════════ */}
        <section className="relative isolate overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(to right, color-mix(in srgb, var(--border) 60%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--border) 60%, transparent) 1px, transparent 1px)",
              backgroundSize: "76px 76px",
              maskImage:
                "radial-gradient(ellipse 78% 68% at 26% 12%, #000 8%, transparent 74%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 78% 68% at 26% 12%, #000 8%, transparent 74%)",
            }}
          />
          <div
            aria-hidden="true"
            data-parallax="12"
            className="pointer-events-none absolute -top-[280px] -left-[220px] size-[640px] rounded-full opacity-70 blur-[80px] light:opacity-35 max-[820px]:size-[420px]"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--accent) 40%, transparent) 0%, color-mix(in srgb, var(--brand-violet) 20%, transparent) 48%, transparent 72%)",
            }}
          />

          <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,4vw,40px)] pt-[86px] pb-[clamp(36px,4.5vw,56px)] min-[1021px]:pt-[118px]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-5">
              <BackLink href="/events" label="All events" />
              <span className="font-mono text-[9.5px] tracking-[0.2em] text-muted-lighter uppercase">
                Event file · /events/{event.slug}
              </span>
            </div>

            <div className="mt-[clamp(28px,4vw,48px)] grid grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] items-center gap-[clamp(20px,2.2vw,32px)] max-[980px]:grid-cols-1">
              {/* ── Editorial title + CTA block ── */}
              <div className="min-w-0 max-[980px]:order-2">
                <div
                  data-hero-item
                  className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-normal tracking-[0.16em] uppercase"
                >
                  <span className="text-[var(--accent)]">{event.category}</span>
                  <span aria-hidden="true" className="text-muted-lighter">
                    /
                  </span>
                  <span className="text-muted">{event.statusLabel}</span>
                </div>

                <h1
                  data-hero-item
                  className="mt-5 mb-0 py-1 font-display text-[clamp(48px,6.8vw,96px)] leading-[0.94] font-bold tracking-[0.015em] text-fg-strong uppercase"
                >
                  {event.title}
                </h1>

                <p
                  data-hero-item
                  className="mt-4 mb-0 max-w-[580px] text-[clamp(16.5px,1.6vw,20px)] leading-[1.5] text-fg-secondary"
                >
                  {event.subtitle}
                </p>

                <blockquote
                  data-hero-item
                  className="mt-6 mb-0 max-w-[560px] border-l-2 border-[var(--accent)] pl-4 text-[14.5px] leading-[1.65] font-medium text-[var(--accent)]"
                >
                  {event.tagline}
                </blockquote>

                <div
                  data-hero-item
                  className="mt-6 flex flex-wrap items-center gap-2"
                >
                  {event.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="border border-border px-3 py-1.5 font-mono text-[9.5px] tracking-[0.1em] text-fg-secondary uppercase"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div data-hero-item className="mt-6 w-full max-w-[380px] max-[980px]:max-w-none">
                  <EventActions
                    slug={event.slug}
                    title={event.title}
                    shareText={event.shortDescription}
                    primaryAction={event.primaryAction}
                    secondaryAction={event.secondaryAction}
                  />
                </div>
              </div>

              {/* ── Clean full-size poster showcase ── */}
              <div className="min-w-0 max-[980px]:order-1">
                <div
                  data-media-reveal
                  className="relative w-full overflow-hidden border border-border bg-surface-secondary"
                >
                  <CompatibleImage
                    src={event.heroImage}
                    alt={event.title}
                    width={1200}
                    height={800}
                    sizes="(max-width: 980px) 100vw, 62vw"
                    priority
                    className="block h-auto w-full"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border border-t-0 border-border bg-surface px-4 py-3 font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  <span className="inline-flex items-center gap-1.5 text-fg-strong">
                    <MapPin size={12} aria-hidden="true" className="text-[var(--accent)]" />
                    CodeBreakers · GCE Kalahandi
                  </span>
                  <a
                    href={`mailto:${CLUB_EMAIL}`}
                    className="truncate lowercase text-muted transition-colors hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                  >
                    {CLUB_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── Full-width hero stats strip ── */}
          <div className="relative w-full border-t border-border">
            <dl
              data-hero-item
              className="m-0 mx-auto grid max-w-[1440px] grid-cols-3 px-[clamp(1.25rem,4vw,40px)]"
            >
              {event.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`min-w-0 border-border-light py-4 sm:py-5 ${
                    index === 0
                      ? "pr-3 sm:pr-5"
                      : "border-l border-border-light px-3 sm:px-5"
                  }`}
                >
                  <dt className="mb-1.5 truncate font-mono text-[8.5px] font-normal tracking-[0.14em] text-muted uppercase sm:mb-2 sm:text-[9.5px] sm:tracking-[0.16em]">
                    {stat.label}
                  </dt>
                  <dd className="m-0 flex flex-wrap items-baseline gap-1 font-display text-[clamp(22px,3vw,44px)] leading-none font-bold tracking-[0.02em] text-fg-strong sm:gap-1.5">
                    {stat.value}
                    <span className="font-mono text-[8px] font-normal tracking-[0.1em] text-[var(--accent)] sm:text-[9.5px] sm:tracking-[0.12em]">
                      {stat.unit}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ══════════════════ OVERVIEW ══════════════════ */}
        <section
          className="border-b border-border"
          aria-labelledby="event-overview-title"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(220px,300px)_minmax(0,1fr)] gap-[clamp(28px,6vw,96px)] px-[clamp(1.25rem,4vw,40px)] py-[clamp(56px,8vw,104px)] max-[900px]:grid-cols-1">
            <div className="sticky top-[104px] self-start max-[900px]:static">
              <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-[var(--accent)] uppercase">
                Briefing
              </p>
              <h2
                id="event-overview-title"
                data-wipe
                className="m-0 font-display text-[clamp(38px,4.4vw,60px)] leading-[0.86] font-bold tracking-[0.02em] text-fg-strong uppercase"
              >
                Overview
              </h2>
              <p className="mt-5 mb-0 text-[12.5px] leading-[1.7] text-muted">
                A quick snapshot of what this programme is, who runs it, and
                where it currently stands.
              </p>
            </div>

            <div className="min-w-0">
              <div className="flex flex-col gap-5">
                {event.description.map((paragraph, index) => (
                  <p
                    key={index}
                    data-rise
                    className={
                      index === 0
                        ? "m-0 text-[clamp(19px,2vw,26px)] leading-[1.5] font-semibold text-fg-strong [text-wrap:pretty]"
                        : "m-0 max-w-[760px] text-[15.5px] leading-[1.75] text-fg-secondary"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-3 border-t border-l border-border-light max-[760px]:grid-cols-1">
                {event.overview.map((item) => (
                  <div
                    key={item.label}
                    data-rise
                    className="border-r border-b border-border-light px-5 py-6"
                  >
                    <span className="block font-mono text-[9px] font-normal tracking-[0.16em] text-muted uppercase">
                      {item.label}
                    </span>
                    <span
                      className="mt-2.5 block text-[17px] leading-[1.2] font-bold"
                      style={
                        item.highlight
                          ? { color: "var(--accent)" }
                          : { color: "var(--foreground-strong)" }
                      }
                    >
                      {item.value}
                    </span>
                    <span className="mt-1.5 block text-[12px] leading-[1.5] text-fg-secondary">
                      {item.subtext}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════ SPECIFICATIONS ══════════════════ */}
        <section
          className="border-b border-border"
          aria-labelledby="event-specs-title"
        >
          <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,40px)] py-[clamp(56px,8vw,104px)]">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
              <div>
                <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-[var(--accent)] uppercase">
                  Specifications
                </p>
                <h2
                  id="event-specs-title"
                  data-wipe
                  className="m-0 font-display text-[clamp(36px,4.8vw,62px)] leading-[0.88] font-bold tracking-[0.02em] text-fg-strong uppercase"
                >
                  {event.advantagesTitle}
                </h2>
              </div>
              <p className="m-0 max-w-[340px] text-[13px] leading-[1.65] text-fg-secondary">
                {event.subtitle} — what to expect on the ground, from the first
                checkpoint to the final demo.
              </p>
            </div>

            <div className="grid grid-cols-2 border-l border-border-light max-[820px]:grid-cols-1">
              {event.advantages.map((item, index) => (
                <article
                  key={item.title}
                  data-rise
                  className="group relative border-r border-b border-border-light px-[clamp(20px,2.4vw,34px)] py-[clamp(24px,3vw,38px)] transition-colors duration-300 hover:bg-surface"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[10px] font-normal tracking-[0.18em] text-muted-lighter transition-colors duration-300 group-hover:text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.tag && (
                      <span className="font-mono text-[9px] font-normal tracking-[0.13em] text-[var(--accent)] uppercase">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-7 mb-2.5 text-[clamp(19px,1.7vw,23px)] leading-[1.2] font-bold text-fg-strong [text-wrap:pretty]">
                    {item.title}
                  </h3>
                  <p className="m-0 max-w-[520px] text-[13.5px] leading-[1.68] text-fg-secondary">
                    {item.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════ TRACKS ══════════════════ */}
        {event.tracks && event.tracks.length > 0 && (
          <section
            className="border-b border-border"
            aria-labelledby="event-tracks-title"
          >
            <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,40px)] py-[clamp(56px,8vw,104px)]">
              <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
                <div>
                  <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-[var(--accent)] uppercase">
                    Choose your arena
                  </p>
                  <h2
                    id="event-tracks-title"
                    data-wipe
                    className="m-0 font-display text-[clamp(36px,4.8vw,62px)] leading-[0.88] font-bold tracking-[0.02em] text-fg-strong uppercase"
                  >
                    Hackathon Domains
                  </h2>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  {String(event.tracks.length).padStart(2, "0")} tracks
                </span>
              </div>

              <div>
                {event.tracks.map((track, index) => (
                  <div
                    key={track.title}
                    data-rise
                    className="group grid grid-cols-[64px_minmax(0,1fr)_minmax(0,1.05fr)] items-start gap-[clamp(16px,3vw,48px)] border-b border-border-light py-[clamp(24px,3vw,36px)] transition-colors duration-300 hover:bg-surface max-[800px]:grid-cols-1 max-[800px]:gap-3"
                  >
                    <span className="font-display text-[clamp(30px,3.2vw,46px)] leading-none font-bold tracking-[0.02em] text-[color-mix(in_srgb,var(--accent)_45%,transparent)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <span className="font-mono text-[9px] font-normal tracking-[0.16em] text-[var(--accent)] uppercase">
                        {track.tag}
                      </span>
                      <h3 className="mt-2 mb-0 max-w-[420px] text-[clamp(21px,2.1vw,30px)] leading-[1.1] font-bold tracking-[-0.01em] text-fg-strong [text-wrap:pretty]">
                        {track.title}
                      </h3>
                    </div>
                    <p className="m-0 text-[13.5px] leading-[1.7] text-fg-secondary [text-wrap:pretty]">
                      {track.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ══════════════════ GALLERY (pinned horizontal) ══════════════════ */}
        <HorizontalGallery
          images={event.galleryImages}
          title={event.galleryTitle}
          label="Photo archive"
          eventTitle={event.title}
        />

        {/* ══════════════════ CTA ══════════════════ */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "color-mix(in srgb, var(--accent) 7%, var(--background))",
            }}
          />
          <div
            aria-hidden="true"
            data-parallax="10"
            className="pointer-events-none absolute -top-[200px] right-[-120px] size-[560px] rounded-full opacity-60 blur-[80px]"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--accent) 40%, transparent) 0%, transparent 70%)",
            }}
          />
          <div className="relative mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-[clamp(28px,5vw,72px)] px-[clamp(1.25rem,4vw,40px)] py-[clamp(56px,8vw,108px)] max-[900px]:grid-cols-1">
            <div>
              <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-[var(--accent)] uppercase">
                {event.statusLabel}
              </p>
              <h2
                data-wipe
                className="m-0 max-w-[860px] font-display text-[clamp(36px,5.6vw,82px)] leading-[0.86] font-bold tracking-[0.02em] text-fg-strong uppercase [text-wrap:balance]"
              >
                {event.ctaHeading}
              </h2>
              <p className="mt-5 mb-0 max-w-[600px] text-[14.5px] leading-[1.7] text-fg-secondary">
                {event.ctaDescription}
              </p>
            </div>

            <div className="flex w-full max-w-[320px] flex-col gap-3 max-[900px]:max-w-none">
              {event.primaryAction && (
                <a
                  href={event.primaryAction.href}
                  target={event.primaryAction.external ? "_blank" : undefined}
                  rel={
                    event.primaryAction.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center justify-between gap-3 border border-[var(--accent)] bg-[var(--accent)] px-6 py-4 text-[14px] font-bold text-btn-primary-ink transition-[filter] duration-200 hover:brightness-110 focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  {event.primaryAction.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {event.secondaryAction && (
                <a
                  href={event.secondaryAction.href}
                  target={event.secondaryAction.external ? "_blank" : undefined}
                  rel={
                    event.secondaryAction.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center justify-between gap-3 border border-border-input px-6 py-4 text-[13.5px] font-semibold text-fg-strong transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  {event.secondaryAction.label}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ══════════════════ RELATED ══════════════════ */}
        <section
          className="mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,4vw,40px)] pt-[clamp(48px,7vw,88px)] pb-[clamp(56px,8vw,104px)]"
          aria-labelledby="more-events"
        >
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
            <div>
              <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-primary uppercase">
                Keep exploring
              </p>
              <h2
                id="more-events"
                data-wipe
                className="m-0 font-display text-[clamp(34px,4.6vw,60px)] leading-[0.88] font-bold tracking-[0.02em] text-fg-strong uppercase"
              >
                More events
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 font-mono text-[10px] font-normal tracking-[0.14em] text-muted uppercase transition-colors hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              All events
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1">
            {related.map((item, index) => (
              <Link
                key={item.slug}
                href={`/events/${item.slug}`}
                data-rise
                className="group relative flex flex-col overflow-hidden border border-border bg-surface text-fg-strong transition-colors duration-300 hover:border-[var(--accent)] focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                style={{ "--accent": item.accent } as React.CSSProperties}
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-surface-secondary">
                  <CompatibleImage
                    src={item.heroImage}
                    alt={item.title}
                    width={800}
                    height={450}
                    sizes="(max-width: 1000px) 100vw, 33vw"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"
                  />
                  <span className="absolute top-3 left-3 border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.badge && (
                    <span className="absolute top-3 right-3 border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-white/90 uppercase backdrop-blur-sm">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <span className="font-mono text-[9px] font-normal tracking-[0.16em] text-[var(--accent)] uppercase">
                    {item.category}
                  </span>
                  <h3 className="m-0 font-display text-[clamp(24px,2.4vw,32px)] leading-[0.94] font-bold tracking-[0.01em] uppercase transition-colors duration-300 group-hover:text-[var(--accent)]">
                    {item.title}
                  </h3>
                  <p className="m-0 line-clamp-2 text-[13px] leading-[1.6] text-fg-secondary">
                    {item.shortDescription}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-light pt-3 font-mono text-[9.5px] tracking-[0.1em] text-muted uppercase">
                    <span>{item.statsSummary}</span>
                    <span className="inline-flex items-center gap-1 text-fg-strong transition-colors group-hover:text-[var(--accent)]">
                      Details
                      <ArrowUpRight
                        size={12}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </ScrollStage>
    </div>
  );
}
