import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";

import {
  CLUB_ALT_EMAIL,
  CLUB_EMAIL,
  COLLEGE_URL,
  EXTERNAL_PORTAL_URL,
  GCEK_ADDRESS,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/seo/metadata";

import PageHeader from "@/components/public/PageHeader";
import ConsentMapEmbed from "@/components/legal/ConsentMapEmbed";
import JsonLd from "@/components/shared/JsonLd";
import {
  IconGithub,
  IconInstagram,
  IconLinkedIn,
} from "@/components/shared/Icons";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with CodeBreakers GCEK. Reach out for collaborations, queries, or to join our coding community at Government College of Engineering Kalahandi.",
  path: "/contact",
  kicker: "Bhawanipatna, Odisha",
  keywords: [
    "contact CodeBreakers",
    "CodeBreakers GCEK contact",
    "reach CodeBreakers",
    "coding club contact",
    "GCEK coding club email",
    "join CodeBreakers",
    "CodeBreakers collaboration",
  ],
});

const CHANNELS = [
  {
    name: "GitHub",
    handle: "@codebreakers-gcek",
    href: SOCIAL_LINKS.github,
    Icon: IconGithub,
  },
  {
    name: "LinkedIn",
    handle: "CodeBreakers GCE Kalahandi",
    href: SOCIAL_LINKS.linkedin,
    Icon: IconLinkedIn,
  },
  {
    name: "Instagram",
    handle: "@gcek.codebreakers",
    href: SOCIAL_LINKS.instagram,
    Icon: IconInstagram,
  },
  {
    name: "Discord",
    handle: "CodeBreakers Server",
    href: SOCIAL_LINKS.discord,
    Icon: ExternalLink,
  },
  {
    name: "Twitter / X",
    handle: "@codebreakersgcek",
    href: SOCIAL_LINKS.twitter,
    Icon: ExternalLink,
  },
];

const QUICK_ITEM_CLS =
  "flex items-center gap-4 border-r border-border-light px-[clamp(1.25rem,4vw,40px)] py-6 transition-colors duration-200 last:border-r-0 hover:bg-surface-hover max-[1000px]:border-r-0 max-[1000px]:border-b";
const QUICK_ICON_CLS =
  "flex size-10 flex-none items-center justify-center border border-border-input text-primary";
const QUICK_LABEL_CLS =
  "mb-1 block font-mono text-[10px] font-normal tracking-[0.12em] text-muted uppercase";
const QUICK_VALUE_CLS =
  "block break-words text-[14.5px] font-semibold text-fg-strong";
const CARD_CLS = "border border-border bg-surface";
const CARD_HEADER_CLS =
  "flex items-center justify-between gap-3 border-b border-border-light px-6 py-4";
const CARD_TITLE_CLS =
  "m-0 font-mono text-[11px] font-normal tracking-[0.12em] text-primary uppercase";
const CARD_SUB_CLS =
  "font-mono text-[10px] tracking-[0.04em] text-muted-light";

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${SITE_NAME}`,
          url: `${SITE_URL}/contact`,
          description:
            "Contact CodeBreakers GCEK at Government College of Engineering Kalahandi, Bhawanipatna, Odisha.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <PageHeader
        kicker="Bhawanipatna, Odisha"
        title="Get In Touch"
        glow="sky"
        lead="Reach out to us anytime — we're here to help with collaborations, events, and joining the club."
      />

      <div className="grid grid-cols-3 border-b border-border max-[1000px]:grid-cols-1">
        <a href={`mailto:${CLUB_EMAIL}`} className={QUICK_ITEM_CLS}>
          <span className={QUICK_ICON_CLS}>
            <Mail size={18} aria-hidden="true" />
          </span>
          <span>
            <span className={QUICK_LABEL_CLS}>Email</span>
            <span className={QUICK_VALUE_CLS}>{CLUB_EMAIL}</span>
          </span>
        </a>

        <a
          href="https://maps.app.goo.gl/GCEKalahandi"
          target="_blank"
          rel="noopener noreferrer"
          className={QUICK_ITEM_CLS}
        >
          <span className={QUICK_ICON_CLS}>
            <MapPin size={18} aria-hidden="true" />
          </span>
          <span>
            <span className={QUICK_LABEL_CLS}>Location</span>
            <span className={QUICK_VALUE_CLS}>GCE Kalahandi, Odisha</span>
          </span>
        </a>

        <div className={QUICK_ITEM_CLS}>
          <span className={QUICK_ICON_CLS}>
            <Clock size={18} aria-hidden="true" />
          </span>
          <span>
            <span className={QUICK_LABEL_CLS}>Availability</span>
            <span className={QUICK_VALUE_CLS}>Mon – Sat, 9 AM – 5 PM</span>
          </span>
        </div>
      </div>

      <div className="px-[clamp(1.25rem,4vw,40px)] pt-14 pb-24">
        <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] items-start gap-8 max-[1000px]:grid-cols-1">
          <div className="flex flex-col gap-7">
            {/* Contact details */}
            <section className={CARD_CLS}>
              <div className={CARD_HEADER_CLS}>
                <h2 className={CARD_TITLE_CLS}>Contact Details</h2>
                <span className={CARD_SUB_CLS}>Official channels</span>
              </div>

              <div className="grid grid-cols-2 max-[1000px]:grid-cols-1">
                <div className="border-r border-border-light p-6 max-[1000px]:border-r-0 max-[1000px]:border-b">
                  <h3 className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.1em] text-muted uppercase">
                    Email Addresses
                  </h3>
                  <div className="flex flex-col gap-2.5">
                    <a
                      href={`mailto:${CLUB_EMAIL}`}
                      className="inline-flex items-center gap-2 break-all text-[13.5px] text-fg hover:text-primary"
                    >
                      <Mail size={14} aria-hidden="true" />
                      {CLUB_EMAIL}
                    </a>
                    <a
                      href={`mailto:${CLUB_ALT_EMAIL}`}
                      className="inline-flex items-center gap-2 break-all text-[13.5px] text-fg hover:text-primary"
                    >
                      <Mail size={14} aria-hidden="true" />
                      {CLUB_ALT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.1em] text-muted uppercase">
                    Campus Address
                  </h3>
                  <address className="text-[14px] leading-[1.65] text-fg-secondary not-italic">
                    <strong className="mb-1 block text-fg-strong">
                      {GCEK_ADDRESS.streetAddress}
                    </strong>
                    {GCEK_ADDRESS.addressLocality}, {GCEK_ADDRESS.addressRegion}
                    <br />
                    PIN — {GCEK_ADDRESS.postalCode}, India
                  </address>
                  <a
                    href={COLLEGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.04em] text-primary hover:underline"
                  >
                    gcekbpatna.ac.in
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </section>

            {/* Campus Map */}
            <section className={CARD_CLS}>
              <div className={CARD_HEADER_CLS}>
                <h2 className={CARD_TITLE_CLS}>Locate Us On Map</h2>
                <span className={CARD_SUB_CLS}>Bhawanipatna</span>
              </div>

              <ConsentMapEmbed iframeClassName="block h-[460px] w-full border-0" />
            </section>
          </div>

          <div className="flex flex-col gap-7">
            {/* Social Media */}
            <section className={CARD_CLS}>
              <div className={CARD_HEADER_CLS}>
                <h2 className={CARD_TITLE_CLS}>Connect With Us</h2>
                <span className={CARD_SUB_CLS}>Social media</span>
              </div>

              <div className="flex flex-col">
                {CHANNELS.map(({ name, handle, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3.5 border-b border-border-lighter px-6 py-[15px] transition-colors duration-180 last:border-b-0 hover:bg-surface-hover"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <Icon width={18} height={18} aria-hidden="true" />
                      <span>
                        <span className="block text-[14.5px] font-semibold text-fg-strong transition-colors duration-180 group-hover:text-primary">
                          {name}
                        </span>
                        <span className="block font-mono text-[11px] tracking-[0.04em] text-muted-light">
                          {handle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>

            {/* Join CTA */}
            <section className="border border-primary bg-primary-alpha px-6 py-7">
              <h3 className="mt-0 mb-2.5 font-display text-[24px] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase">
                Want to join us?
              </h3>
              <p className="mt-0 mb-5 text-[14.5px] leading-[1.6] text-fg-secondary">
                We&apos;re always looking for passionate developers to join
                CodeBreakers. Start your journey today via our member portal.
              </p>
              <a
                href={EXTERNAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-btn-primary px-5 py-[13px] text-[13.5px] font-bold text-btn-primary-ink hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                Get Started
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </section>

            {/* Quick Info */}
            <section className={CARD_CLS}>
              <div className={CARD_HEADER_CLS}>
                <h2 className={CARD_TITLE_CLS}>Quick Info</h2>
                <span className={CARD_SUB_CLS}>Membership</span>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 px-6 py-[22px] [&_li]:flex [&_li]:gap-2.5 [&_li]:text-[14px] [&_li]:leading-[1.55] [&_li]:text-fg-secondary [&_li_span]:font-bold [&_li_span]:text-primary">
                <li>
                  <span aria-hidden="true">-</span>
                  Recruitment happens at the beginning of each academic year.
                </li>
                <li>
                  <span aria-hidden="true">-</span>
                  Open to all branches of GCE Kalahandi students.
                </li>
                <li>
                  <span aria-hidden="true">-</span>
                  No prior coding experience required to join.
                </li>
                <li>
                  <span aria-hidden="true">-</span>
                  Follow us on socials for event updates and announcements.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
