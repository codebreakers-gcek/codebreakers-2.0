"use client";

import { useEffect, useState } from "react";

import { useThemeStore } from "@/lib/stores/theme";

import Grainient from "./Grainient";

const DARK_COLORS = ["#04070d", "#071329", "#0f2854", "#0a3340", "#1d4ed8"];
const LIGHT_COLORS = ["#f7faff", "#e6f0ff", "#d4e8ff", "#d8f5f8", "#60a5fa"];

export default function GrainientBackdrop({
  className = "",
}: {
  className?: string;
}) {
  const theme = useThemeStore((s) => s.theme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  return (
    <div className={className} aria-hidden="true">
      <Grainient
        colors={isLight ? LIGHT_COLORS : DARK_COLORS}
        type="linear"
        angle={55}
        bands={1}
        flow={0.85}
        scale={1.15}
        speed={0.55}
        softness={1}
        silk={0.32}
        grainAmount={0.055}
        grainSize={1.2}
        grainAnimated
        contrast={isLight ? 0.85 : 0.92}
        saturation={isLight ? 0.85 : 0.95}
        interactive
        stir={0.85}
        clickSwirl
        intro={false}
        lightMode={isLight}
        dpr={1}
      />
    </div>
  );
}
