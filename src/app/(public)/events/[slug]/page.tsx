import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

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

  const facts = [
    ...event.stats.map((stat) => ({
      label: stat.label,
      value: `${stat.value} ${stat.unit}`,
    })),
    ...event.overview.map((item) => ({
      label: item.label,
      value: item.value,
    })),
  ].slice(0, 4);

  const related = codebreakersEvents
    .filter((item) => item.slug !== event.slug)
    .slice(0, 3);

  const DETAIL_SECTION_CLS =
    "mt-[72px] border-t border-border px-[clamp(1.25rem,4vw,40px)] pt-14";
  const DETAIL_HEAD_CLS =
    "flex flex-wrap items-baseline justify-between gap-5 border-b border-border pb-[22px]";
  const DETAIL_HEADING_CLS =
    "m-0 font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase";
  const DETAIL_SUB_CLS =
    "font-mono text-[11px] font-normal tracking-[0.12em] text-[var(--accent,var(--primary))] uppercase";
  const ADV_GRID_CLS =
    "grid grid-cols-2 border-l border-border-light max-[1000px]:grid-cols-1";
  const ADV_CARD_CLS =
    "border-r border-b border-border-light px-6 py-7 transition-colors duration-200 hover:bg-surface";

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
      <div className="relative overflow-hidden px-[clamp(1.25rem,4vw,40px)] pt-14 pb-0 min-[1021px]:pt-[106px]">
        <div
          className="pointer-events-none absolute -top-[260px] -right-[180px] size-[680px] rounded-full blur-[34px] [background:radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--brand-lime)_34%,transparent)_0%,color-mix(in_srgb,var(--brand-sky)_24%,transparent)_46%,transparent_72%)] light:opacity-40"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1360px]">
          <BackLink href="/events" label="All events" />

          <div className="mt-[30px] grid grid-cols-[minmax(0,1.35fr)_360px] items-start gap-14 max-[1000px]:grid-cols-1 max-[1000px]:gap-10">
            <div className="min-w-0">
              <p className="mt-0 mb-[22px] flex flex-wrap items-center gap-3 font-mono text-[11px] font-normal tracking-[0.08em] text-muted uppercase">
                <span className="bg-primary px-2.5 py-1 text-btn-primary-ink">
                  {event.badge ?? event.statusLabel}
                </span>
                <span className="text-[var(--accent,var(--muted))]">
                  {event.category}
                </span>
              </p>
              <h1 className="m-0 [text-wrap:pretty] text-[clamp(40px,5.2vw,72px)] leading-[0.99] font-bold tracking-[-0.03em] text-fg-strong">
                {event.title}
              </h1>
              <p className="mt-6 mb-0 max-w-[660px] [text-wrap:pretty] text-[19px] leading-[1.55] text-fg-secondary">
                {event.subtitle}
              </p>

              <dl className="mt-10 mb-0 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-px border border-border bg-border max-[1000px]:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-bg px-[18px] py-5">
                    <dt className="mb-[9px] font-mono text-[11px] font-normal tracking-[0.09em] text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="m-0 font-mono text-[13px] leading-[1.45] tracking-[0.04em] text-fg-strong">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex max-w-[700px] flex-col gap-4 text-[16.5px] leading-[1.72] text-fg">
                {event.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                <blockquote className="mt-2 border-l-[3px] border-[var(--accent,var(--primary))] bg-surface px-5 py-4 text-[15px] font-semibold text-[var(--accent,var(--primary))]">
                  {event.tagline}
                </blockquote>
              </div>
            </div>

            <aside className="min-w-0">
              <div className="sticky top-[100px] max-[1000px]:static">
                <div className="border border-border [background:var(--drop-zone)]">
                  <CompatibleImage
                    src={event.heroImage}
                    alt={event.title}
                    width={640}
                    height={800}
                    sizes="(max-width: 1000px) 100vw, 360px"
                    priority
                    className="block h-auto w-full"
                  />
                </div>

                <EventActions
                  slug={event.slug}
                  title={event.title}
                  shareText={event.shortDescription}
                  primaryAction={event.primaryAction}
                  secondaryAction={event.secondaryAction}
                />

                <div className="mt-[26px] border-t border-border pt-[18px]">
                  <p className="mt-0 mb-2 font-mono text-[11px] font-normal tracking-[0.06em] text-muted uppercase">
                    Organised by
                  </p>
                  <p className="m-0 font-mono text-[12px] tracking-[0.04em] text-fg-secondary">
                    CodeBreakers · GCE Kalahandi
                  </p>
                  <a
                    href={`mailto:${CLUB_EMAIL}`}
                    className="mt-1 inline-block font-mono text-[12px] tracking-[0.04em] text-muted-light hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                  >
                    {CLUB_EMAIL}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Advantages / Specifications */}
      <section className={DETAIL_SECTION_CLS}>
        <div className="mx-auto max-w-[1360px]">
          <div className={DETAIL_HEAD_CLS}>
            <h2 className={DETAIL_HEADING_CLS}>{event.advantagesTitle}</h2>
            <span className={DETAIL_SUB_CLS}>{event.subtitle}</span>
          </div>

          <div className={ADV_GRID_CLS}>
            {event.advantages.map((item) => (
              <div key={item.title} className={ADV_CARD_CLS}>
                {item.tag && (
                  <span className="mb-2.5 inline-block font-mono text-[10px] font-normal tracking-[0.1em] text-[var(--accent,var(--primary))] uppercase">
                    {item.tag}
                  </span>
                )}
                <h3 className="mt-0 mb-2.5 text-[20px] font-bold text-fg-strong">
                  {item.title}
                </h3>
                <p className="m-0 text-[14.5px] leading-[1.6] text-fg-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks (e.g. HackVerse'26) */}
      {event.tracks && event.tracks.length > 0 && (
        <section className={DETAIL_SECTION_CLS}>
          <div className="mx-auto max-w-[1360px]">
            <div className={DETAIL_HEAD_CLS}>
              <h2 className={DETAIL_HEADING_CLS}>Hackathon Domains</h2>
              <span className={DETAIL_SUB_CLS}>Choose your arena</span>
            </div>

            <div className={ADV_GRID_CLS}>
              {event.tracks.map((track) => (
                <div key={track.title} className={ADV_CARD_CLS}>
                  <span className="mb-2.5 inline-block font-mono text-[10px] font-normal tracking-[0.1em] text-[var(--accent,var(--primary))] uppercase">
                    {track.tag}
                  </span>
                  <h3 className="mt-0 mb-2.5 text-[20px] font-bold text-fg-strong">
                    {track.title}
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[1.6] text-fg-secondary">
                    {track.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {event.galleryImages.length > 0 && (
        <section className={DETAIL_SECTION_CLS}>
          <div className="mx-auto max-w-[1360px]">
            <div className={DETAIL_HEAD_CLS}>
              <h2 className={DETAIL_HEADING_CLS}>{event.galleryTitle}</h2>
              <span className={DETAIL_SUB_CLS}>
                {event.galleryImages.length} archive photos
              </span>
            </div>

            <div className="mt-7 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
              {event.galleryImages.map((imageUrl, index) => (
                <div
                  key={`${imageUrl}-${index}`}
                  className="group relative aspect-[4/3] overflow-hidden border border-border [background:var(--drop-zone)]"
                >
                  <CompatibleImage
                    src={imageUrl}
                    alt={`${event.title} photo ${index + 1}`}
                    width={640}
                    height={480}
                    sizes="(max-width: 760px) 100vw, 280px"
                    className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.05] motion-reduce:transition-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="mt-[72px] border-t border-b border-border bg-surface px-[clamp(1.25rem,4vw,40px)] py-[52px]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-8">
          <div>
            <span className={DETAIL_SUB_CLS}>{event.statusLabel}</span>
            <h2 className="mt-2.5 mb-0 font-display text-[clamp(30px,3.6vw,48px)] leading-none font-bold tracking-[0.02em] text-fg-strong uppercase">
              {event.ctaHeading}
            </h2>
            <p className="mt-3 mb-0 max-w-[560px] text-[15.5px] leading-[1.6] text-fg-secondary">
              {event.ctaDescription}
            </p>
          </div>
          {event.primaryAction && (
            <a
              href={event.primaryAction.href}
              target={event.primaryAction.external ? "_blank" : undefined}
              rel={
                event.primaryAction.external ? "noopener noreferrer" : undefined
              }
              className="inline-flex items-center gap-[9px] bg-btn-primary px-6 py-[15px] text-[14.5px] font-bold text-btn-primary-ink hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              {event.primaryAction.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      {/* Related events */}
      <section
        className="mt-[88px] border-t border-border px-[clamp(1.25rem,4vw,40px)] pt-16 pb-24"
        aria-labelledby="more-events"
      >
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-baseline justify-between gap-6 border-b border-border pb-6">
          <h2
            id="more-events"
            className="m-0 font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase"
          >
            More events
          </h2>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-normal tracking-[0.07em] text-muted uppercase hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            All events
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
        <div className="mx-auto mt-px grid max-w-[1360px] grid-cols-3 gap-px bg-border-light max-[1000px]:grid-cols-1">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/events/${item.slug}`}
              className="flex min-h-[150px] flex-col gap-[11px] bg-bg px-6 pt-[26px] pb-[30px] text-fg-strong transition-colors duration-200 hover:bg-surface focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              style={{ "--accent": item.accent } as React.CSSProperties}
            >
              <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-[var(--accent,var(--muted))] uppercase">
                {item.category}
              </span>
              <span className="[text-wrap:pretty] text-[19px] leading-[1.25] font-bold tracking-[-0.015em]">
                {item.title}
              </span>
              <span className="mt-auto font-mono text-[11px] tracking-[0.04em] text-muted-light">
                {item.statsSummary}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
