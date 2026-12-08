"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Globe, Mail, Maximize2 } from "lucide-react";

import CompatibleImage from "@/components/shared/CompatibleImage";
import Sheet from "@/components/shared/Sheet";
import {
  IconGithub,
  IconInstagram,
  IconLinkedIn,
} from "@/components/shared/Icons";

export const TEAM_FILTER_BAR_CLS =
  "sticky top-[59px] z-[var(--z-sticky)] flex flex-wrap items-center justify-between gap-5 border-b border-border bg-nav-surface px-[clamp(1.25rem,4vw,40px)] py-4 backdrop-blur-[12px] min-[1021px]:static min-[1021px]:bg-bg min-[1021px]:backdrop-blur-none max-[720px]:static";

export function TeamJoinBanner({
  kicker,
  title,
  lead,
  action,
}: {
  kicker: string;
  title: string;
  lead: string;
  action: ReactNode;
}) {
  return (
    <section className="mt-6 border-t border-border bg-surface px-[clamp(1.25rem,4vw,40px)] py-12">
      <div className="flex flex-wrap items-center justify-between gap-8">
        <div>
          <p className="m-0 font-mono text-[11px] font-normal tracking-[0.16em] text-primary uppercase">
            {kicker}
          </p>
          <h2 className="mt-2.5 mb-0 font-display text-[clamp(28px,3.5vw,46px)] leading-none font-bold tracking-[0.02em] text-fg-strong uppercase">
            {title}
          </h2>
          <p className="mt-2.5 mb-0 text-[15px] text-fg-secondary">{lead}</p>
        </div>
        {action}
      </div>
    </section>
  );
}

export const TEAM_JOIN_ACTION_CLS =
  "inline-flex items-center gap-[9px] bg-btn-primary px-[22px] py-[14px] text-[14px] font-bold text-btn-primary-ink hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2";

export interface RosterMember {
  image: string;
  title: string;
  subtitle?: string;
  handle: string;
  borderColor: string;
  url: string;
  email?: string;
  socials?: {
    github?: string;
    instagram?: string;
    linkedin?: string;
    website?: string;
  };
}

export interface RosterGroup {
  id: string;
  title: string;
  blurb: string;
  accent: string;
  members: RosterMember[];
}

export default function MemberRoster({ groups }: { groups: RosterGroup[] }) {
  const reduceMotion = useReducedMotion() ?? false;
  const flat = groups.flatMap((group) =>
    group.members.map((member) => ({
      ...member,
      groupTitle: group.title,
      accent: member.borderColor || group.accent,
    })),
  );
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex === null ? null : flat[openIndex];

  let runningIndex = 0;

  return (
    <>
      <div className="px-[clamp(1.25rem,4vw,40px)] pb-16">
        {groups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className="pt-16"
            style={{ "--accent": group.accent } as React.CSSProperties}
          >
            <header className="flex flex-wrap items-baseline justify-between gap-6 border-b border-border pb-5">
              <div className="flex flex-wrap items-baseline gap-4">
                <h2 className="m-0 font-display text-[clamp(32px,3.6vw,50px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase">
                  {group.title}
                </h2>
                <span className="font-mono text-[11px] font-normal tracking-[0.07em] text-[var(--accent,var(--muted))] uppercase">
                  {group.members.length}{" "}
                  {group.members.length === 1 ? "member" : "members"}
                </span>
              </div>
              <p className="m-0 max-w-[420px] text-[14.5px] leading-[1.55] text-fg-secondary">
                {group.blurb}
              </p>
            </header>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] border-l border-border-light max-[560px]:grid-cols-2">
              {group.members.map((member) => {
                const index = runningIndex++;
                return (
                  <button
                    key={`${group.id}-${member.title}-${index}`}
                    type="button"
                    className="group/person relative flex cursor-pointer flex-col overflow-visible border-0 border-r border-b border-border-light bg-bg px-[18px] pt-5 pb-4 text-left transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:z-[2] hover:-translate-y-1 hover:scale-[1.02] hover:bg-surface hover:shadow-[0_20px_44px_var(--shadow-lg)] focus-visible:z-[2] focus-visible:-translate-y-1 focus-visible:scale-[1.02] focus-visible:bg-surface focus-visible:shadow-[0_20px_44px_var(--shadow-lg)] focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:transition-colors motion-reduce:hover:transform-none motion-reduce:hover:shadow-none max-[560px]:px-3 max-[560px]:pt-3.5 max-[560px]:pb-3"
                    style={
                      {
                        "--accent": member.borderColor || group.accent,
                      } as React.CSSProperties
                    }
                    onClick={() => setOpenIndex(index)}
                    aria-haspopup="dialog"
                    aria-label={`More about ${member.title}`}
                  >
                    <span className="relative mb-4 block aspect-square w-full border border-border-light">
                      <span className="absolute inset-0 flex items-center justify-center overflow-hidden [background:var(--drop-zone)] transition-[transform,box-shadow] duration-[420ms] ease-[cubic-bezier(0.16,0.85,0.2,1.06)] group-hover/person:-translate-y-[9px] group-hover/person:scale-[1.05] group-hover/person:shadow-[0_16px_34px_var(--shadow-lg)] group-focus-visible/person:-translate-y-[9px] group-focus-visible/person:scale-[1.05] group-focus-visible/person:shadow-[0_16px_34px_var(--shadow-lg)] motion-reduce:transition-none motion-reduce:group-hover/person:transform-none motion-reduce:group-hover/person:shadow-none">
                        <span
                          className="font-display text-[40px] leading-none font-bold tracking-[0.02em] text-[var(--accent,var(--muted))] uppercase"
                          aria-hidden="true"
                        >
                          {member.title.charAt(0)}
                        </span>
                        {member.image && (
                          <CompatibleImage
                            src={member.image}
                            alt=""
                            width={420}
                            height={420}
                            sizes="(max-width: 560px) 50vw, 210px"
                            className="absolute inset-0 size-full object-cover object-top"
                          />
                        )}
                      </span>
                    </span>

                    <span className="text-[15.5px] leading-[1.25] font-bold text-fg-strong max-[560px]:text-[14px]">
                      {member.title}
                    </span>
                    <span className="mt-[7px] font-mono text-[11px] font-normal tracking-[0.07em] text-[var(--accent,var(--muted))] uppercase">
                      {member.subtitle || member.handle}
                    </span>

                    <span className="mt-auto flex translate-y-1.5 items-center justify-between gap-2.5 border-t border-border-light pt-3.5 opacity-0 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/person:translate-y-0 group-hover/person:opacity-100 group-focus-visible/person:translate-y-0 group-focus-visible/person:opacity-100 hover-none:translate-y-0 hover-none:opacity-100 motion-reduce:transform-none motion-reduce:transition-opacity">
                      <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-fg-secondary uppercase">
                        View profile
                      </span>
                      <span
                        className="flex size-6 flex-none items-center justify-center border border-border-input text-muted transition-colors duration-250 group-hover/person:border-primary group-hover/person:text-primary group-focus-visible/person:border-primary group-focus-visible/person:text-primary pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px]"
                        aria-hidden="true"
                      >
                        <Maximize2 size={13} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {active && (
        <Sheet
          label={active.title}
          accent={active.accent}
          onClose={() => setOpenIndex(null)}
          footer={
            flat.length > 1 ? (
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-[9px] border border-border-input bg-transparent px-[22px] py-[14px] font-mono text-[11px] font-normal tracking-[0.07em] text-muted uppercase hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                onClick={() =>
                  setOpenIndex(((openIndex ?? 0) + 1) % flat.length)
                }
              >
                Next member →
              </button>
            ) : undefined
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.title}
              initial={reduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[minmax(0,320px)_minmax(0,1fr)] max-[760px]:grid-cols-1"
              style={{ "--accent": active.accent } as React.CSSProperties}
            >
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex min-h-[380px] items-center justify-center overflow-hidden border-r border-border [background:var(--drop-zone)] max-[760px]:min-h-[240px] max-[760px]:border-r-0 max-[760px]:border-b"
              >
                <span
                  className="font-display text-[150px] leading-none font-bold tracking-[0.02em] text-[var(--accent,var(--muted))] uppercase"
                  aria-hidden="true"
                >
                  {active.title.charAt(0)}
                </span>
                {active.image && (
                  <CompatibleImage
                    src={active.image}
                    alt=""
                    width={720}
                    height={720}
                    sizes="(max-width: 760px) 100vw, 320px"
                    className="absolute inset-0 size-full object-cover object-top"
                  />
                )}
              </motion.div>

              <div className="flex flex-col p-[clamp(28px,3.4vw,52px)]">
                <h2 className="m-0 break-words [text-wrap:pretty] text-[clamp(30px,3.4vw,46px)] leading-[1.05] font-bold tracking-[-0.028em] text-fg-strong">
                  {active.title}
                </h2>
                {active.subtitle && (
                  <p className="mt-3 mb-0 font-mono text-[11px] font-normal tracking-[0.1em] text-[var(--accent,var(--primary))] uppercase">
                    {active.subtitle}
                  </p>
                )}

                <dl className="mt-8 mb-0 grid grid-cols-2 gap-px border border-border bg-border max-[760px]:grid-cols-1">
                  <div className="bg-bg px-[18px] py-4">
                    <dt className="mb-[7px] font-mono text-[11px] font-normal tracking-[0.09em] text-muted uppercase">
                      Group
                    </dt>
                    <dd className="m-0 font-mono text-[12px] tracking-[0.04em] text-fg-strong">
                      {active.groupTitle}
                    </dd>
                  </div>
                  <div className="bg-bg px-[18px] py-4">
                    <dt className="mb-[7px] font-mono text-[11px] font-normal tracking-[0.09em] text-muted uppercase">
                      Handle
                    </dt>
                    <dd className="m-0 font-mono text-[12px] tracking-[0.04em] text-fg-strong">
                      {active.handle}
                    </dd>
                  </div>
                </dl>

                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-8">
                  {active.socials?.github && (
                    <a
                      href={active.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-[9px] border border-border-input px-[18px] py-3 font-mono text-[11px] font-normal tracking-[0.06em] text-fg-strong uppercase transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                    >
                      <IconGithub width={15} height={15} aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                  {active.socials?.linkedin && (
                    <a
                      href={active.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-[9px] border border-border-input px-[18px] py-3 font-mono text-[11px] font-normal tracking-[0.06em] text-fg-strong uppercase transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                    >
                      <IconLinkedIn width={15} height={15} aria-hidden="true" />
                      LinkedIn
                    </a>
                  )}
                  {active.socials?.instagram &&
                    active.socials.instagram !== "#" && (
                      <a
                        href={active.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-[9px] border border-border-input px-[18px] py-3 font-mono text-[11px] font-normal tracking-[0.06em] text-fg-strong uppercase transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                      >
                        <IconInstagram
                          width={15}
                          height={15}
                          aria-hidden="true"
                        />
                        Instagram
                      </a>
                    )}
                  {(active.socials?.website || active.url) && (
                    <a
                      href={active.socials?.website || active.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-[9px] border border-border-input px-[18px] py-3 font-mono text-[11px] font-normal tracking-[0.06em] text-fg-strong uppercase transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                    >
                      <Globe size={15} aria-hidden="true" />
                      Profile
                    </a>
                  )}
                  {active.email?.trim() && (
                    <a
                      href={`mailto:${active.email.trim()}`}
                      className="inline-flex items-center gap-[9px] border border-border-input px-[18px] py-3 font-mono text-[11px] font-normal tracking-[0.06em] text-fg-strong uppercase transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                    >
                      <Mail size={15} aria-hidden="true" />
                      Email
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Sheet>
      )}
    </>
  );
}
