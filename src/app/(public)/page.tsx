import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  CLUB_FAQS,
  codebreakersEvents,
  LEARNING_PATH_STEPS,
  MARQUEE_TOPICS,
  TECHNICAL_DOMAINS,
  testimonials,
} from "@/data";
import {
  CLUB_EMAIL,
  EXTERNAL_PORTAL_URL,
  ogImage,
  organizationJsonLd,
  pageMetadata,
  SITE_DEFAULT_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

import JsonLd from "@/components/shared/JsonLd";
import Reveal from "@/components/public/Reveal";
import CountUp from "@/components/public/CountUp";
import ScrollProgress from "@/components/public/ScrollProgress";
import GrainientBackdrop from "@/components/public/GrainientBackdrop";
import EventsSectionShowcase from "@/components/public/EventsSectionShowcase";

import AsciiHero from "./AsciiHero";
import { FaqAccordion } from "./HomeInteractive";
import ProjectsShowcase from "@/components/public/ProjectsShowcase";

const SECTION_CLS = "relative z-[1] px-[clamp(1.25rem,4vw,40px)] pt-24";
const SECTION_HEAD_CLS =
  "group/head flex flex-wrap items-end justify-between gap-6 border-b border-border pb-[26px]";
const SECTION_TITLE_CLS =
  "m-0 font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-900 ease-[cubic-bezier(0.16,0.8,0.2,1)] group-data-[reveal=in]/head:[clip-path:inset(0_0_0_0)] motion-reduce:[clip-path:none] motion-reduce:transition-none";
const SECTION_LINK_CLS =
  "font-mono text-[12px] font-normal tracking-[0.06em] text-muted uppercase hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2";

export const metadata: Metadata = {
  ...pageMetadata({
    title: SITE_DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    path: "/",
    image: ogImage(SITE_NAME, {
      kicker: "Official Coding Club",
      meta: "GCE Kalahandi · cbgcek.dev",
    }),
  }),
  title: {
    absolute: SITE_DEFAULT_TITLE,
  },
};

export default function Home() {
  const stats = [
    { value: 500, label: "active student developers", tone: "text-fg-strong" },
    {
      value: 50,
      label: "contests, talks & sprints",
      tone: "text-brand-violet",
    },
    {
      value: TECHNICAL_DOMAINS.length,
      label: "core technical domains",
      tone: "text-primary",
    },
    {
      value: 2017,
      label: "founded at CSE, GCEK",
      tone: "text-[var(--brand-red)]",
    },
  ];

  return (
    <div className="relative flex flex-col">
      <GrainientBackdrop className="pointer-events-none fixed inset-0 z-0 opacity-[0.68] light:opacity-[0.56]" />
      <ScrollProgress />

      <JsonLd
        data={[
          organizationJsonLd(),
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            inLanguage: "en-IN",
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "SiteNavigationElement",
                position: 1,
                name: "Home",
                url: SITE_URL,
              },
              {
                "@type": "SiteNavigationElement",
                position: 2,
                name: "About Us",
                url: `${SITE_URL}/about-us`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 3,
                name: "Developers",
                url: `${SITE_URL}/developers`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 4,
                name: "Projects",
                url: `${SITE_URL}/projects`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 5,
                name: "Events",
                url: `${SITE_URL}/events`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 6,
                name: "Contact",
                url: `${SITE_URL}/contact`,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: CLUB_FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
        ]}
      />

      <AsciiHero />

      <div
        className="relative z-[1] overflow-hidden border-b border-border bg-[color-mix(in_srgb,var(--background-secondary)_88%,transparent)] py-[13px]"
        aria-hidden="true"
      >
        <div className="flex w-max will-change-transform motion-safe:animate-[marqueeLeft_34s_linear_infinite]">
          {[0, 1].map((half) => (
            <div key={half} className="flex flex-none gap-[26px] pr-[26px]">
              {MARQUEE_TOPICS.map((word) => (
                <span
                  key={word}
                  className="inline-flex items-center gap-[26px] font-display text-[24px] leading-none font-medium tracking-[0.1em] whitespace-nowrap text-primary uppercase"
                >
                  <span>{word}</span>
                  <span className="text-muted-lighter">:</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-[1] grid grid-cols-5 border-b border-border max-[1100px]:grid-cols-2">
        {stats.map((stat) => (
          <Reveal
            key={stat.label}
            className="border-r border-border px-[clamp(16px,1.9vw,28px)] py-[34px] last:border-r-0 max-[1100px]:border-b max-[1100px]:border-border-light max-[1100px]:py-7 max-[1100px]:even:border-r-0 max-[1100px]:before:hidden before:invisible before:mb-2 before:block before:font-mono before:text-[11px] before:font-normal before:tracking-[0.14em] before:uppercase before:content-['Open_to']"
          >
            <CountUp
              value={stat.value}
              className={`block font-display text-[56px] leading-none font-bold tracking-[0.02em] uppercase max-[560px]:text-[46px] ${stat.tone}`}
            />
            <span className="mt-2.5 block font-mono text-[11px] font-normal tracking-[0.06em] text-muted uppercase">
              {stat.label}
            </span>
          </Reveal>
        ))}
        <Reveal className="border-r-0 bg-[color-mix(in_srgb,var(--background-secondary)_68%,transparent)] px-[clamp(16px,1.9vw,28px)] py-[34px] max-[1100px]:col-span-2 max-[1100px]:py-7">
          <span className="mb-2 block font-mono text-[11px] font-normal tracking-[0.14em] text-primary uppercase">
            Open to
          </span>
          <span className="block font-display text-[clamp(30px,3.1vw,52px)] leading-none font-bold tracking-[0.02em] whitespace-nowrap text-fg-secondary uppercase">
            All branches
          </span>
          <span className="mt-2.5 block font-mono text-[11px] font-normal tracking-[0.06em] text-muted uppercase">
            no prior coding experience required
          </span>
        </Reveal>
      </div>

      {/* What We Do / Domains */}
      <section id="domains" className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.18em] text-brand-sky uppercase">
              What we do
            </p>
            <h2 className={SECTION_TITLE_CLS}>Build. Code. Deploy.</h2>
          </div>
          <p className="m-0 max-w-[420px] text-[15px] leading-[1.55] text-fg-secondary">
            As the official programming club of GCE Kalahandi, we manage the
            institute&apos;s digital front and fest portals like INSPRANO,
            UDAAN, and GeeksForGeeks Campus Body.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-6 border-t border-l border-border-light max-[1100px]:grid-cols-2 max-[760px]:grid-cols-1">
          {TECHNICAL_DOMAINS.map((domain, index) => (
            <Reveal
              key={domain.id}
              className="group/module relative min-h-[240px] overflow-hidden border-r border-b border-border-light px-[clamp(12px,1.3vw,18px)] pt-[26px] pb-[30px] transition-colors duration-250 hover:bg-[color-mix(in_srgb,var(--module-bar)_15%,transparent)]"
              delay={index}
              style={
                {
                  "--module-bar": domain.barColor,
                  "--module-accent": domain.accentColor,
                } as React.CSSProperties
              }
            >
              <span
                className="absolute top-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[var(--module-bar)] transition-transform duration-800 ease-[cubic-bezier(0.16,0.8,0.2,1)] group-data-[reveal=in]/module:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="block font-mono text-[11px] font-normal tracking-[0.08em] text-[var(--module-accent)] uppercase">
                  {domain.index}
                </span>
                <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-muted-light uppercase">
                  {domain.symbol}
                </span>
              </div>
              <h3 className="mt-5 mb-2.5 font-display text-[clamp(16px,1.35vw,22px)] leading-[0.96] font-bold tracking-[0.04em] text-fg-strong uppercase">
                {domain.name}
              </h3>
              <p className="m-0 text-[13.5px] leading-[1.55] text-fg-secondary">
                {domain.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Flagship Events */}
      <section id="events" className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.18em] text-[var(--brand-red)] uppercase">
              Flagship programs
            </p>
            <h2 className={SECTION_TITLE_CLS}>Events</h2>
          </div>
          <Link href="/events" className={SECTION_LINK_CLS}>
            All events →
          </Link>
        </Reveal>

        <EventsSectionShowcase events={codebreakersEvents} />
      </section>

      {/* Featured Projects (GSAP Horizontal ScrollTrigger) */}
      <ProjectsShowcase embedded />

      {/* Learning Path */}
      <section id="learning-path" className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.18em] text-brand-violet uppercase">
              Learning path
            </p>
            <h2 className={SECTION_TITLE_CLS}>How we level up</h2>
          </div>
          <Link href="/about-us" className={SECTION_LINK_CLS}>
            Our story →
          </Link>
        </Reveal>

        <div className="mt-5">
          {LEARNING_PATH_STEPS.map((step, index) => (
            <Reveal
              key={step.title}
              delay={index}
              style={{ "--accent": step.accent } as React.CSSProperties}
            >
              <div className="grid grid-cols-[76px_minmax(0,1.4fr)_minmax(0,2fr)_minmax(0,1fr)] items-center gap-7 border-b border-border-light px-[22px] py-[26px] transition-colors duration-200 hover:bg-surface-hover max-[1100px]:grid-cols-1 max-[1100px]:gap-3">
                <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-muted-lighter uppercase">
                  {step.index}
                </span>
                <span className="min-w-0">
                  <span className="block text-[26px] leading-[1.15] font-bold tracking-[-0.02em] text-fg-strong">
                    {step.title}
                  </span>
                  <span className="mt-[9px] flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-normal tracking-[0.06em] uppercase">
                    <span className="text-[var(--accent,var(--muted))]">
                      {step.tag}
                    </span>
                  </span>
                </span>
                <span className="text-[15px] leading-[1.55] text-fg-secondary">
                  {step.description}
                </span>
                <Link
                  href="/events"
                  className="inline-flex cursor-pointer items-center gap-2 justify-self-end border border-[var(--accent,var(--primary))] bg-nav-surface px-[13px] py-[9px] font-mono text-[11px] font-normal tracking-[0.08em] text-[var(--accent,var(--primary))] uppercase transition-[background-color,color] duration-200 hover:bg-[var(--accent,var(--primary))] hover:text-bg focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 max-[1100px]:justify-self-start max-[1100px]:text-left"
                >
                  Explore
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.18em] text-brand-sky uppercase">
              Community voices
            </p>
            <h2 className={SECTION_TITLE_CLS}>What our members say</h2>
          </div>
          <Link href="/developers" className={SECTION_LINK_CLS}>
            Meet the developers →
          </Link>
        </Reveal>

        <div className="relative mt-8 flex flex-col gap-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_4%,#000_96%,transparent_100%)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
          {[
            { items: testimonials.slice(0, 5), reverse: false, key: "row-1" },
            { items: testimonials.slice(5), reverse: true, key: "row-2" },
          ].map((row) => (
            <div
              key={row.key}
              className={`flex w-max will-change-transform hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] ${
                row.reverse
                  ? "motion-safe:animate-[marqueeRight_54s_linear_infinite]"
                  : "motion-safe:animate-[marqueeLeft_48s_linear_infinite]"
              }`}
            >
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex flex-none gap-4 pr-4"
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {row.items.map((item) => (
                    <article
                      key={`${copy}-${item.id}`}
                      className="flex w-[clamp(300px,34vw,420px)] flex-none flex-col justify-between gap-5 border border-border-light bg-bg p-[26px] transition-[background-color,border-color] duration-200 hover:border-border-input hover:bg-surface"
                    >
                      <p className="m-0 text-[15.5px] leading-[1.65] text-fg">
                        &ldquo;{item.message}&rdquo;
                      </p>
                      <div className="flex items-baseline justify-between gap-3 border-t border-border-lighter pt-4">
                        <div>
                          <span className="block text-[15px] font-bold text-fg-strong">
                            {item.name}
                          </span>
                          <span className="mt-[3px] block font-mono text-[11px] tracking-[0.04em] text-muted-light">
                            {item.role}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] font-normal tracking-[0.1em] text-primary uppercase">
                          Batch {item.batch}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.18em] text-brand-violet uppercase">
              Knowledge base
            </p>
            <h2 className={SECTION_TITLE_CLS}>Frequently Asked</h2>
          </div>
          <Link href="/contact" className={SECTION_LINK_CLS}>
            Ask a question →
          </Link>
        </Reveal>

        <FaqAccordion />
      </section>

      {/* Final CTA */}
      <section
        id="join"
        className="relative z-[1] mt-24 grid grid-cols-[minmax(0,1.55fr)_auto] items-center gap-16 bg-primary px-[clamp(1.25rem,4vw,40px)] py-[72px] text-btn-primary-ink max-[900px]:grid-cols-1 max-[900px]:gap-8"
      >
        <div>
          <p className="m-0 font-mono text-[11px] font-normal tracking-[0.18em] text-[color-mix(in_srgb,var(--btn-primary-text)_62%,transparent)] uppercase">
            Ready to enter?
          </p>
          <h2 className="mt-5 mb-0 font-display text-[clamp(40px,5vw,74px)] leading-[0.88] font-bold tracking-[0.02em] text-btn-primary-ink uppercase">
            Build with us.
            <br />
            Ship real code.
          </h2>
          <p className="mt-[22px] mb-0 max-w-[660px] text-[17px] leading-[1.55] text-[color-mix(in_srgb,var(--btn-primary-text)_78%,transparent)]">
            Join 500+ student developers at Government College of Engineering
            Kalahandi building projects, competing in hackathons, and growing
            together.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 justify-self-end max-[900px]:justify-self-start">
          <a
            href={EXTERNAL_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-bg px-[26px] py-4 text-[15px] font-bold text-primary hover:bg-surface focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            Join the community
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <p className="m-0 font-mono text-[12px] tracking-[0.04em] text-[color-mix(in_srgb,var(--btn-primary-text)_55%,transparent)]">
            Or email{" "}
            <a href={`mailto:${CLUB_EMAIL}`} className="underline">
              {CLUB_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
