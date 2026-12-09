"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Share2 } from "lucide-react";

const BASE_ACTION =
  "flex cursor-pointer items-center justify-center gap-[9px] px-5 py-[14px] font-inherit text-[13.5px] tracking-[0.01em] transition-[background-color,border-color,color,filter] duration-200 focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2";
const PRIMARY_ACTION = `${BASE_ACTION} border border-[var(--accent,var(--primary))] bg-[var(--accent,var(--primary))] font-bold text-btn-primary-ink hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-48`;
const SECONDARY_ACTION = `${BASE_ACTION} border border-border-input bg-transparent font-semibold text-fg-strong hover:border-[var(--accent,var(--primary))] hover:text-[var(--accent,var(--primary))]`;

type Props = {
  slug: string;
  title: string;
  shareText: string;
  primaryAction?: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondaryAction?: {
    label: string;
    href: string;
    external?: boolean;
  };
};

export default function EventActions({
  slug,
  title,
  shareText,
  primaryAction,
  secondaryAction,
}: Props) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = `${window.location.origin}/events/${slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url });
        return;
      } catch {
        // Cancelled or unavailable
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="mt-[18px] flex flex-col gap-2.5">
      {primaryAction && (
        <a
          className={PRIMARY_ACTION}
          href={primaryAction.href}
          target={primaryAction.external ? "_blank" : undefined}
          rel={primaryAction.external ? "noopener noreferrer" : undefined}
        >
          {primaryAction.label}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {secondaryAction && (
        <a
          className={SECONDARY_ACTION}
          href={secondaryAction.href}
          target={secondaryAction.external ? "_blank" : undefined}
          rel={secondaryAction.external ? "noopener noreferrer" : undefined}
        >
          {secondaryAction.label}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      <button type="button" className={SECONDARY_ACTION} onClick={share}>
        {copied ? "Link copied" : "Share event"}
        {copied ? (
          <Check size={15} aria-hidden="true" />
        ) : (
          <Share2 size={15} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
