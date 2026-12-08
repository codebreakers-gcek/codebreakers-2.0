import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  CLUB_MILESTONES,
  CORE_OBJECTIVES,
  officialIncharges,
  SessionImageLinks,
} from "@/data";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo/metadata";

import ClubTimelineSection from "@/components/public/ClubTimelineSection";
import PageHeader from "@/components/public/PageHeader";
import CompatibleImage from "@/components/shared/CompatibleImage";
import JsonLd from "@/components/shared/JsonLd";
import Reveal from "@/components/public/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "CodeBreakers is the official coding and technology club of the Department of Computer Science and Engineering at Government College of Engineering, Kalahandi (GCEK). Established in 2017, officially named in 2019, and registered in 2025.",
  path: "/about-us",
  kicker: "Est. 2017 · CSE, GCEK",
  keywords: [
    "About CodeBreakers GCEK",
    "CodeBreakers About Us",
    "GCEK coding club",
    "Dr. Ashok Kumar Bhoi",
    "Department of Computer Science and Engineering GCEK",
    "Government College of Engineering Kalahandi tech club",
    "CodeBreakers history",
  ],
});

const SECTION_CLS =
  "px-[clamp(1.25rem,4vw,40px)] pt-[72px] [&+&]:mt-[72px] [&+&]:border-t [&+&]:border-border";
const SECTION_HEAD_CLS =
  "flex flex-wrap items-end justify-between gap-6 border-b border-border pb-[26px]";
const SECTION_KICKER_CLS =
  "mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.18em] text-primary uppercase";
const SECTION_TITLE_CLS =
  "m-0 font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase";
const SECTION_LEAD_CLS =
  "m-0 max-w-[440px] text-[15px] leading-[1.55] text-fg-secondary";
const STORY_TAG_CLS =
  "inline-flex items-center border border-[color-mix(in_srgb,var(--primary)_45%,transparent)] bg-transparent px-[13px] py-1.5 font-mono text-[11px] font-normal tracking-[0.05em] text-primary uppercase";
const SECONDARY_LINK_CLS =
  "inline-flex cursor-pointer items-center gap-[9px] border border-border-input bg-transparent px-[22px] py-[14px] font-mono text-[11px] font-normal tracking-[0.07em] text-fg-strong uppercase hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2";

export default function AboutUsPage() {
  return (
    <div className="flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${SITE_NAME}`,
          url: `${SITE_URL}/about-us`,
          description:
            "History, milestones, faculty mentorship, and mission of CodeBreakers, the official coding club of GCE Kalahandi.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <PageHeader
        kicker="Est. 2017 · Officially Registered 2025"
        title="The CodeBreakers Story"
        glow="sky"
        lead="Department of Computer Science and Engineering · Government College of Engineering, Kalahandi."
      />

      {/* Story & Milestones */}
      <section className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className={SECTION_KICKER_CLS}>
              Official club profile &amp; history
            </p>
            <h2 className={SECTION_TITLE_CLS}>
              Official Technical &amp; Coding Community of CSE, GCEK
            </h2>
          </div>
          <p className={SECTION_LEAD_CLS}>
            CodeBreakers — Learn. Build. Innovate. Lead.
          </p>
        </Reveal>

        <div className="mt-9 grid grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)] items-start gap-12 max-[1100px]:grid-cols-1">
          <div className="flex flex-col gap-[18px] text-[16.5px] leading-[1.72] text-fg [&_strong]:font-bold [&_strong]:text-fg-strong">
            <p>
              <strong>CodeBreakers</strong> is the official coding and
              technology club of the{" "}
              <strong>Department of Computer Science and Engineering</strong> at{" "}
              <strong>
                Government College of Engineering, Kalahandi (GCEK)
              </strong>
              . The club was initially established in <strong>2017</strong>{" "}
              through the collective initiative of the students and faculty of
              the CSE Department, with the vision of fostering a culture of
              coding, innovation, collaboration, and continuous learning among
              students.
            </p>
            <p>
              In <strong>2019</strong>, the club was formally named{" "}
              <strong>CodeBreakers</strong>, marking the beginning of its
              journey as a dedicated platform for students to explore and
              strengthen their technical abilities. The club has been guided by
              the mentorship of <strong>Dr. Ashok Kumar Bhoi</strong>, Assistant
              Professor, Department of Computer Science and Engineering, who has
              served as the Professor-in-Charge and played an important role in
              nurturing the club&apos;s growth and activities.
            </p>
            <p>
              Over the years, CodeBreakers has evolved beyond being a coding
              club into a platform for{" "}
              <strong>
                technical development, innovation, leadership, and professional
                growth
              </strong>
              . Through coding sessions, technical events, workshops,
              competitions, hackathons, and collaborative projects, the club
              provides students with opportunities to transform their academic
              knowledge into practical skills and real-world solutions.
            </p>
            <p>
              In <strong>2025</strong>, CodeBreakers was{" "}
              <strong>officially registered as a club</strong>, marking a
              significant milestone in its journey and further strengthening its
              role within the institution.
            </p>
            <p>
              Today, CodeBreakers continues to empower students to learn,
              experiment, collaborate, and innovate. The achievements of its
              members in hackathons, technical competitions, internships,
              projects, and other professional pursuits reflect the impact of
              the club&apos;s efforts in shaping their careers.
            </p>

            <div className="mt-2 flex flex-wrap gap-2.5">
              <span className={STORY_TAG_CLS}>Est. 2017 · Registered 2025</span>
              <span className={STORY_TAG_CLS}>Dept of CSE, GCE Kalahandi</span>
              <span className={STORY_TAG_CLS}>500+ Student Developers</span>
            </div>
          </div>

          <aside className="flex flex-col gap-5 border border-border bg-surface p-4 sm:p-5">
            <div className="overflow-hidden border border-border-light bg-surface-secondary">
              <CompatibleImage
                src="/website/banner.webp"
                alt="CodeBreakers GCEK technical session with students"
                width={800}
                height={520}
                sizes="(max-width: 1100px) 100vw, 42vw"
                className="block h-auto w-full"
              />
            </div>

            <div className="flex items-center justify-between border-b border-border-light pb-3 font-mono text-[10.5px] tracking-[0.12em] text-primary uppercase">
              <span>Institutional Profile</span>
              <span>GCE Kalahandi</span>
            </div>

            <dl className="m-0 grid grid-cols-2 gap-3">
              {[
                { label: "Established", value: "2017", sub: "CSE Initiative" },
                { label: "Formally Named", value: "2019", sub: "CodeBreakers" },
                { label: "Registered Club", value: "2025", sub: "Official GCEK" },
                { label: "Community", value: "500+", sub: "Student Coders" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border border-border-light bg-bg px-3.5 py-3"
                >
                  <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 mb-0 font-display text-[26px] leading-none font-bold text-fg-strong">
                    {stat.value}
                  </dd>
                  <span className="mt-1 block font-mono text-[10.5px] text-primary">
                    {stat.sub}
                  </span>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Guiding Minds / Official Incharges */}
      <section className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className={SECTION_KICKER_CLS}>Institutional leadership</p>
            <h2 className={SECTION_TITLE_CLS}>Our Guiding Minds</h2>
          </div>
          <p className={SECTION_LEAD_CLS}>
            Faculty patrons and institutional leadership of Government College
            of Engineering Kalahandi.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-3 gap-6 max-[1100px]:grid-cols-1">
          {officialIncharges.map((incharge) => (
            <article
              key={incharge.id}
              className="flex flex-col overflow-hidden border border-border bg-surface shadow-[var(--card-lift)] transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1 hover:border-primary"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border [background:var(--drop-zone)]">
                <CompatibleImage
                  src={incharge.image}
                  alt={incharge.name}
                  width={640}
                  height={480}
                  sizes="(max-width: 1100px) 100vw, 33vw"
                  className="size-full object-cover"
                />
                <span className="absolute top-3 left-3 border border-border-input bg-bg px-2.5 py-1 font-mono text-[10px] font-normal tracking-[0.08em] text-primary uppercase">
                  {incharge.designation}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                <h3 className="m-0 text-[20px] font-bold tracking-[-0.015em] text-fg-strong">
                  {incharge.name}
                </h3>
                <p className="m-0 text-[14px] font-semibold text-primary">
                  {incharge.role}
                </p>
                <p className="m-0 font-mono text-[11px] tracking-[0.04em] text-muted-light">
                  {incharge.department}
                </p>
                {incharge.quote && (
                  <blockquote className="mt-auto mb-0 border-l-2 border-primary bg-bg-secondary px-3.5 py-3 text-[13.5px] leading-[1.55] text-fg-secondary">
                    &ldquo;{incharge.quote}&rdquo;
                  </blockquote>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Scroll-Driven Club Timeline below Our Guiding Minds */}
      <ClubTimelineSection milestones={CLUB_MILESTONES} showStoryLink={false} />

      {/* Core Objectives */}
      <section className={SECTION_CLS}>
        <Reveal className={SECTION_HEAD_CLS}>
          <div>
            <p className={SECTION_KICKER_CLS}>Core pillars</p>
            <h2 className={SECTION_TITLE_CLS}>Our Core Objectives</h2>
          </div>
          <p className={SECTION_LEAD_CLS}>
            Preparing members for software engineering, competitive coding, and
            technical leadership.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-4 border-t border-l border-border-light max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
          {CORE_OBJECTIVES.map((item) => (
            <div
              key={item.index}
              className="relative border-r border-b border-border-light px-[22px] pt-7 pb-8 transition-colors duration-200 hover:bg-surface-hover"
              style={{ "--accent": item.accent } as React.CSSProperties}
            >
              <span
                className="absolute top-0 left-0 h-[3px] w-full bg-[var(--accent,var(--primary))]"
                aria-hidden="true"
              />
              <span className="block font-mono text-[11px] font-normal tracking-[0.08em] text-[var(--accent,var(--primary))] uppercase">
                {item.index}
              </span>
              <h3 className="mt-[18px] mb-2.5 text-[19px] font-bold text-fg-strong">
                {item.title}
              </h3>
              <p className="m-0 text-[14px] leading-[1.6] text-fg-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <div className="px-[clamp(1.25rem,4vw,40px)] pt-16 pb-24">
        <div className="flex flex-wrap gap-3">
          <Link
            href="/developers"
            className="inline-flex items-center gap-[9px] bg-btn-primary px-[22px] py-[14px] text-[14px] font-bold text-btn-primary-ink hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            Meet Executive Council
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/events" className={SECONDARY_LINK_CLS}>
            Explore Events
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/contact" className={SECONDARY_LINK_CLS}>
            Contact Us
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
