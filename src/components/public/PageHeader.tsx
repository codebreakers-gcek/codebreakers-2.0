import type { ReactNode } from "react";

type Props = {
  kicker: ReactNode;
  title: string;
  lead: ReactNode;
  glow?: "sky" | "red" | "violet" | "ember";
};

const GLOW_TOKENS: Record<
  NonNullable<Props["glow"]>,
  { accentClass: string; background: string }
> = {
  sky: {
    accentClass: "text-brand-sky",
    background:
      "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--brand-sky) 50%, transparent) 0%, color-mix(in srgb, var(--brand-indigo) 35%, transparent) 45%, transparent 72%)",
  },
  red: {
    accentClass: "text-danger",
    background:
      "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--brand-red) 42%, transparent) 0%, color-mix(in srgb, var(--brand-ember) 28%, transparent) 45%, transparent 72%)",
  },
  violet: {
    accentClass: "text-brand-violet",
    background:
      "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--brand-violet) 42%, transparent) 0%, color-mix(in srgb, var(--brand-sky) 26%, transparent) 45%, transparent 72%)",
  },
  ember: {
    accentClass: "text-brand-ember",
    background:
      "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--brand-ember) 42%, transparent) 0%, color-mix(in srgb, var(--brand-red) 26%, transparent) 45%, transparent 72%)",
  },
};

/**
 * The full-bleed header band shared by every public archive page
 */
export default function PageHeader({
  kicker,
  title,
  lead,
  glow = "sky",
}: Props) {
  const tone = GLOW_TOKENS[glow];

  return (
    <header className="relative overflow-hidden border-b border-border px-[clamp(1.25rem,4vw,40px)] pt-[72px] pb-[34px] min-[1021px]:pt-[114px] min-[1021px]:pb-[38px]">
      <div
        className="pointer-events-none absolute -top-[160px] -right-[120px] size-[340px] rounded-full opacity-55 blur-[32px] min-[721px]:-top-[230px] min-[721px]:-right-[150px] min-[721px]:size-[620px] min-[721px]:opacity-100 light:opacity-35"
        style={{ background: tone.background }}
        aria-hidden="true"
      />
      <div className="relative flex flex-wrap items-end justify-between gap-10">
        <div>
          <p
            className={`mb-[18px] font-mono text-[11px] font-normal tracking-[0.18em] uppercase ${tone.accentClass}`}
          >
            {kicker}
          </p>
          <h1 className="m-0 font-display text-[clamp(56px,7vw,104px)] leading-[0.86] font-bold tracking-[0.03em] text-fg-strong uppercase">
            {title}
          </h1>
        </div>
        <p className="m-0 max-w-[440px] text-[16px] leading-[1.6] text-fg-secondary">
          {lead}
        </p>
      </div>
    </header>
  );
}
