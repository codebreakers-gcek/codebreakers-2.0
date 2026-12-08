"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { CodeBreakersEvent } from "@/data/eventsData";
import CompatibleImage from "@/components/shared/CompatibleImage";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function EventsSectionShowcase({
  events,
}: {
  events: CodeBreakersEvent[];
}) {
  const featuredEvents = events.slice(0, 3);

  if (featuredEvents.length === 0) return null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="pt-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {featuredEvents.map((event, idx) => (
            <motion.div
              key={event.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: 0.06 * idx,
                ease: EASE_OUT_EXPO,
              }}
              className="h-full"
              style={{ "--accent": event.accent } as React.CSSProperties}
            >
              <Link
                href={`/events/${event.slug}`}
                className="group relative flex h-full flex-col overflow-hidden border border-border bg-surface text-fg-strong transition-colors duration-200 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                {/* Uniform 16:10 thumbnail frame across all 3 cards */}
                <div className="relative aspect-[16/10] w-full flex-none overflow-hidden border-b border-border bg-surface-secondary">
                  <CompatibleImage
                    src={event.heroImage}
                    alt={event.title}
                    width={800}
                    height={500}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="size-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
                  />
                  <span className="absolute top-3 left-3 border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                  {event.badge && (
                    <span className="absolute top-3 right-3 border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-white/90 uppercase backdrop-blur-sm">
                      {event.badge}
                    </span>
                  )}
                </div>

                {/* Uniform editorial copy body */}
                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <span className="font-mono text-[10.5px] tracking-[0.12em] text-[var(--accent,var(--primary))] uppercase">
                    {event.category}
                  </span>

                  <h3 className="m-0 font-display text-[1.45rem] leading-[1.02] font-bold tracking-[0.02em] text-fg-strong uppercase transition-colors group-hover:text-primary">
                    {event.title}
                  </h3>

                  <p className="m-0 line-clamp-2 text-[13.5px] leading-[1.58] text-fg-secondary">
                    {event.shortDescription}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-light pt-3 font-mono text-[10.5px] tracking-[0.08em] text-muted uppercase">
                    <span>{event.statsSummary}</span>
                    <span className="inline-flex items-center gap-1 text-fg-strong transition-colors group-hover:text-primary">
                      Details
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
