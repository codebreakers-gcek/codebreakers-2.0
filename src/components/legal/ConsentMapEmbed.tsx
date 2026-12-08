"use client";

import { ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";

import {
  saveCustomConsentPreferences,
  setPreferencesModalOpen,
  useConsentState,
} from "@/lib/consent/consentStore";

export default function ConsentMapEmbed({
  iframeClassName,
}: {
  iframeClassName?: string;
}) {
  const consent = useConsentState();
  const allowed = consent.preferences.externalEmbeds;

  if (allowed) {
    return (
      <iframe
        title="Government College of Engineering Kalahandi Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.237795724791!2d83.10372987527153!3d19.914381681470527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a24ef3382020aa3%3A0x6720328dfbfd451a!2sGovernment%20College%20Of%20Engineering%2CKalahandi(Autonomous)!5e0!3m2!1sen!2sin!4v1764689440519!5m2!1sen!2sin"
        className={iframeClassName}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="flex flex-col gap-3 border border-border bg-surface-secondary p-6">
      <div className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.08em] text-primary uppercase">
        <MapPin size={15} aria-hidden="true" />
        Interactive Map Disabled by Privacy Preference
      </div>
      <p className="m-0 text-[13.5px] leading-[1.55] text-fg-secondary">
        Enabling the interactive Google Maps embed sends your browser request
        and IP address to Google. Review our{" "}
        <Link
          href="/legal/cookie-policy"
          className="text-primary underline underline-offset-[3px]"
        >
          Cookie Policy
        </Link>{" "}
        or enable third-party map embeds below.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() =>
            saveCustomConsentPreferences(
              { ...consent.preferences, externalEmbeds: true },
              "preferences_modal",
            )
          }
          className="cursor-pointer rounded-[6px] bg-btn-primary px-[15px] py-[9px] text-[12.5px] font-bold text-btn-primary-ink hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          Load Interactive Map
        </button>
        <button
          type="button"
          onClick={() => setPreferencesModalOpen(true)}
          className="cursor-pointer rounded-[6px] border border-border-input px-[15px] py-[9px] text-[12.5px] font-semibold text-fg-strong hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          Privacy Choices
        </button>
        <a
          href="https://maps.app.goo.gl/GCEKalahandi"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-light px-3.5 py-[9px] text-[12.5px] font-semibold text-primary hover:border-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          Open in Google Maps
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
