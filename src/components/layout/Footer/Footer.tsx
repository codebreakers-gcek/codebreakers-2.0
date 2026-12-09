import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail as IconMail, MapPin, ShieldCheck } from "lucide-react";

import {
  CLUB_EMAIL,
  COLLEGE_URL,
  EXTERNAL_HACKVERSE_URL,
  EXTERNAL_PORTAL_URL,
  GCEK_ADDRESS,
  SOCIAL_LINKS,
} from "@/lib/seo/metadata";

import {
  IconGithub,
  IconInstagram,
  IconLinkedIn,
} from "@/components/shared/Icons";
import PrivacyChoicesButton from "@/components/legal/PrivacyChoicesButton";

const CLUB_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/developers", label: "Developers" },
  { href: "/#faq", label: "FAQs" },
];

const PROGRAM_LINKS = [
  { href: "/events", label: "All Events" },
  { href: "/events/hackverse", label: "HackVerse'26" },
  { href: "/events/ideathon", label: "INNOVATE-X" },
  { href: "/events/sessions", label: "Tech Sessions" },
];

const ECOSYSTEM_LINKS = [
  { href: EXTERNAL_PORTAL_URL, label: "Member Portal", external: true },
  { href: EXTERNAL_HACKVERSE_URL, label: "HackVerse Portal", external: true },
  { href: COLLEGE_URL, label: "GCE Kalahandi", external: true },
  { href: "/contact", label: "Contact & Campus", external: false },
];

const LEGAL_LINKS = [
  { href: "/legal", label: "Legal Center" },
  { href: "/legal/privacy-policy", label: "Privacy Policy" },
  { href: "/legal/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/legal/cookie-policy", label: "Cookie Policy" },
  { href: "/legal/parental-consent", label: "Under-18 Rules" },
  { href: "/legal/grievance-redressal", label: "Grievance Desk" },
];

const SOCIAL_BUTTONS = [
  { href: SOCIAL_LINKS.github, label: "GitHub", Icon: IconGithub, external: true },
  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", Icon: IconLinkedIn, external: true },
  { href: SOCIAL_LINKS.instagram, label: "Instagram", Icon: IconInstagram, external: true },
  { href: `mailto:${CLUB_EMAIL}`, label: "Email", Icon: IconMail, external: false },
];

const LINK_CLS =
  "group/link inline-flex items-center gap-1.5 py-0.5 text-[13.5px] leading-[1.6] text-fg-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2";

const HEADING_CLS =
  "mb-3.5 block font-mono text-[11px] font-normal tracking-[0.14em] text-muted uppercase";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative z-[1] mt-auto border-t border-border bg-bg"
    >
      <div
        className="h-[2px] w-full [background:var(--spectrum-gradient)] opacity-85"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,40px)] pt-14 pb-8">
        {/* Top editorial band */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Campus Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-3.5 text-fg-strong focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <Image
                  src="/codebreakers-logo.png"
                  alt=""
                  width={34}
                  height={34}
                  className="size-[34px] flex-none object-contain"
                />
                <span className="flex flex-col">
                  <span className="font-display text-[26px] leading-none font-bold tracking-[0.12em] text-fg-strong uppercase">
                    CodeBreakers
                  </span>
                  <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
                    CSE · GCE Kalahandi · Est. 2017
                  </span>
                </span>
              </Link>

              <p className="m-0 max-w-md text-[14px] leading-[1.65] text-fg-secondary">
                Official coding and software engineering collective of the
                Department of Computer Science &amp; Engineering at Government
                College of Engineering, Kalahandi.
              </p>
            </div>

            {/* Social icon row + Member Portal CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_BUTTONS.map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex size-9 items-center justify-center border border-border-input bg-surface text-fg-secondary transition-colors duration-150 hover:border-primary hover:bg-primary-alpha hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  <Icon width={15} height={15} aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Campus Address box */}
            <address className="flex max-w-md flex-col gap-1.5 border-l-2 border-border-input pl-3.5 font-mono text-[12px] leading-[1.55] tracking-[0.02em] text-muted not-italic">
              <span className="inline-flex items-center gap-1.5 text-fg-secondary">
                <MapPin size={13} className="shrink-0 text-primary" aria-hidden="true" />
                {GCEK_ADDRESS.streetAddress}
              </span>
              <span>
                {GCEK_ADDRESS.addressLocality}, {GCEK_ADDRESS.addressRegion} —{" "}
                {GCEK_ADDRESS.postalCode}, India
              </span>
              <a
                href={`mailto:${CLUB_EMAIL}`}
                className="w-fit text-primary hover:underline focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                {CLUB_EMAIL}
              </a>
            </address>
          </div>

          {/* 4-column structured navigation */}
          <nav
            className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4 lg:col-span-7"
            aria-label="Footer"
          >
            <div className="flex flex-col gap-1">
              <span className={HEADING_CLS}>Club</span>
              {CLUB_LINKS.map(({ href, label }) => (
                <Link key={href} href={href} className={LINK_CLS}>
                  {label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-1">
              <span className={HEADING_CLS}>Programs</span>
              {PROGRAM_LINKS.map(({ href, label }) => (
                <Link key={href} href={href} className={LINK_CLS}>
                  {label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-1">
              <span className={HEADING_CLS}>Ecosystem</span>
              {ECOSYSTEM_LINKS.map(({ href, label, external }) =>
                external ? (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLS}
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={12}
                      className="text-muted-light transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link key={href} href={href} className={LINK_CLS}>
                    {label}
                  </Link>
                ),
              )}
            </div>

            <div className="flex flex-col gap-1">
              <span className={HEADING_CLS}>Legal</span>
              {LEGAL_LINKS.map(({ href, label }) => (
                <Link key={href} href={href} className={LINK_CLS}>
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        {/* Bottom closure bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-light pt-6 font-mono text-[11.5px] tracking-[0.03em] text-muted-light">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-fg-secondary">
              © {year} CodeBreakers GCEK.
            </span>
            <span aria-hidden="true" className="text-muted-lighter">
              ·
            </span>
            <span>All rights reserved.</span>
            <span aria-hidden="true" className="hidden text-muted-lighter sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">
              Bhawanipatna, Odisha, India
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/legal/security-policy"
              className="text-fg-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              Security
            </Link>
            <Link
              href="/legal/accessibility-statement"
              className="text-fg-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              Accessibility
            </Link>
            <PrivacyChoicesButton
              className="inline-flex cursor-pointer items-center gap-1.5 border border-border-input bg-surface px-2.5 py-1 text-[11px] font-medium text-fg-strong transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              label="Privacy Choices"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
