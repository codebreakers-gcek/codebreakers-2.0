"use client";

import { setPreferencesModalOpen } from "@/lib/consent/consentStore";

export default function PrivacyChoicesButton({
  className,
  label = "Privacy Choices",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => setPreferencesModalOpen(true)}
    >
      {label}
    </button>
  );
}
