import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

import { SITE_NAME } from "@/lib/seo/metadata";
import { IconCCLogo } from "@/components/shared/Icons";

export const revalidate = 86400;

const COLOR = {
  background: "#ECFAD8",
  ink: "#0A0A0A",
};

const FONT = {
  display: "Handjet",
  body: "Hanken Grotesk",
  mono: "JetBrains Mono",
};

const WIDTH = 1200;
const HEIGHT = 630;
const LONG_TITLE_CHARS = 32;
const TITLE_CHAR_BUDGET = 60;

const ASCII_CHARS = ".:-=+*xX0S8#@";
const ASCII_COLS = 102;
const ASCII_ROWS = 28;

type AsciiRun = {
  text: string;
  alpha: number;
};

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function distToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  const t =
    lenSq === 0
      ? 0
      : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const cx = ax + t * dx;
  const cy = ay + t * dy;
  return Math.hypot(px - cx, py - cy);
}

function asciiAlphaAt(x: number, y: number): number {
  // Distance to left logo, center-left title band, and bottom descriptor band
  const dLogo = Math.hypot(x - 114, y - 284);
  const dTitle = distToSegment(x, y, 310, 275, 860, 275);
  const dDesc = distToSegment(x, y, 310, 545, 680, 545);

  const logoFade = smoothstep(65, 225, dLogo);
  const titleFade = smoothstep(75, 250, dTitle);
  const descFade = smoothstep(55, 200, dDesc);

  const factor = Math.min(logoFade, titleFade, descFade);
  const raw = factor * 0.8; // 0% behind content -> 80% in open background
  return Math.round(raw * 20) / 20; // quantize to 0.05 steps for clean span runs
}

function buildAsciiRows(): AsciiRun[][] {
  const rows: AsciiRun[][] = [];
  for (let r = 0; r < ASCII_ROWS; r++) {
    const y = ((r + 0.5) / ASCII_ROWS) * HEIGHT;
    const runs: AsciiRun[] = [];
    for (let c = 0; c < ASCII_COLS; c++) {
      const x = ((c + 0.5) / ASCII_COLS) * WIDTH;
      const nx = c / ASCII_COLS;
      const ny = r / ASCII_ROWS;
      const wave =
        Math.sin(nx * 7.5 + ny * 3.2) * 0.35 +
        Math.cos(ny * 6.0 - nx * 4.5) * 0.3 +
        Math.sin((nx + ny) * 11.0) * 0.2 +
        0.5;
      const clamped = Math.max(0, Math.min(0.999, wave));
      const ch = ASCII_CHARS[Math.floor(clamped * ASCII_CHARS.length)];
      const alpha = asciiAlphaAt(x, y);

      const prev = runs[runs.length - 1];
      if (prev && prev.alpha === alpha) {
        prev.text += ch;
      } else {
        runs.push({ text: ch, alpha });
      }
    }
    rows.push(runs);
  }
  return rows;
}

const ASCII_GRID = buildAsciiRows();

const FONT_FILES = [
  { file: "Handjet-Bold.ttf", name: FONT.display, weight: 700 },
  { file: "HankenGrotesk-Bold.ttf", name: FONT.body, weight: 700 },
  { file: "JetBrainsMono-Regular.ttf", name: FONT.mono, weight: 400 },
  { file: "JetBrainsMono-Medium.ttf", name: FONT.mono, weight: 500 },
] as const;

type LoadedFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500 | 700;
  style: "normal";
};

let cachedFonts: LoadedFont[] | null = null;

async function readFontBuffer(
  file: string,
  origin: string,
): Promise<ArrayBuffer> {
  try {
    const modId = "cloudflare" + ":workers";
    const cf = (await import(
      /* @vite-ignore */ /* webpackIgnore: true */ modId
    )) as {
      env?: { ASSETS?: { fetch: (input: RequestInfo) => Promise<Response> } };
    };
    if (cf?.env?.ASSETS) {
      const res = await cf.env.ASSETS.fetch(
        new Request(`https://assets.local/og-fonts/${file}`),
      );
      if (res.ok) {
        return await res.arrayBuffer();
      }
    }
  } catch {
    // Not in Cloudflare Workers runtime; fall back below
  }

  try {
    const { readFile } = await import(
      /* @vite-ignore */ /* webpackIgnore: true */ "node:fs/promises"
    );
    const { join } = await import(
      /* @vite-ignore */ /* webpackIgnore: true */ "node:path"
    );
    const buffer = await readFile(
      join(process.cwd(), "public/og-fonts", file),
    );
    return buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength,
    ) as ArrayBuffer;
  } catch {
    const res = await fetch(new URL(`/og-fonts/${file}`, origin));
    if (!res.ok) {
      throw new Error(`Failed to load OG font: ${file} (${res.status})`);
    }
    return await res.arrayBuffer();
  }
}

async function loadFonts(origin: string): Promise<LoadedFont[]> {
  if (cachedFonts) return cachedFonts;
  const loaded = await Promise.all(
    FONT_FILES.map(async (font) => {
      const data = await readFontBuffer(font.file, origin);
      return {
        name: font.name,
        data,
        weight: font.weight,
        style: "normal" as const,
      };
    }),
  );
  cachedFonts = loaded;
  return loaded;
}

function clean(value: string | null | undefined): string {
  return (value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function boundedTitle(value: string | null) {
  const text = clean(value);
  return Array.from(text || SITE_NAME)
    .slice(0, 120)
    .join("");
}

function boundedLine(value: string | null | undefined, limit = 80) {
  return Array.from(clean(value)).slice(0, limit).join("");
}

function titleFontSize(title: string) {
  return title.length > LONG_TITLE_CHARS ? 52 : 68;
}

function fitTitle(title: string) {
  if (title.length <= TITLE_CHAR_BUDGET) return title;
  const cut = title.slice(0, TITLE_CHAR_BUDGET);
  const lastSpace = cut.lastIndexOf(" ");
  const base =
    lastSpace > TITLE_CHAR_BUDGET * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.trimEnd()}…`;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const rawTitle = boundedTitle(params.get("title"));
  const isHome =
    rawTitle === SITE_NAME || rawTitle.toLowerCase() === "codebreakers";
  const title = fitTitle(rawTitle);
  const kicker = boundedLine(params.get("kicker")) || "Official Coding and Technical Society";
  const meta = boundedLine(params.get("meta")) || "GCE Kalahandi · cbgcek.dev";
  const fonts = await loadFonts(request.nextUrl.origin);

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        background: COLOR.background,
        fontFamily: FONT.body,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed ASCII grid smoothly blended 80% outside -> 10% behind content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "4px 6px",
          fontFamily: FONT.mono,
          fontWeight: 500,
          fontSize: 15,
          lineHeight: 1.48,
          letterSpacing: "0.22em",
          whiteSpace: "pre",
        }}
      >
        {ASCII_GRID.map((runs, rowIdx) => (
          <div key={rowIdx} style={{ display: "flex" }}>
            {runs.map((run, runIdx) => (
              <span
                key={runIdx}
                style={{ color: `rgba(10, 10, 10, ${run.alpha})` }}
              >
                {run.text}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Left-aligned brand mark scaled to match headline */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 226,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <IconCCLogo width={116} height={116} fill={COLOR.ink} />
      </div>

      {/* Center-left primary wordmark / page title */}
      <div
        style={{
          position: "absolute",
          left: 310,
          top: isHome ? 236 : 220,
          maxWidth: 660,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {!isHome && (
          <div
            style={{
              fontFamily: FONT.mono,
              fontWeight: 500,
              fontSize: 18,
              lineHeight: 1,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: COLOR.ink,
            }}
          >
            CODEBREAKERS GCEK
          </div>
        )}
        <div
          style={{
            fontFamily: isHome ? FONT.display : FONT.body,
            fontWeight: 700,
            fontSize: isHome ? 96 : titleFontSize(title),
            lineHeight: isHome ? 0.92 : 1.06,
            letterSpacing: isHome ? "0.06em" : "-0.03em",
            textTransform: isHome ? "uppercase" : "none",
            color: COLOR.ink,
          }}
        >
          {isHome ? "CodeBreakers" : title}
        </div>
      </div>

      {/* Bottom-aligned two-line descriptor */}
      <div
        style={{
          position: "absolute",
          left: 310,
          bottom: 54,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: 28,
            lineHeight: 1.2,
            letterSpacing: "-0.015em",
            color: COLOR.ink,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontFamily: FONT.mono,
            fontWeight: 400,
            fontSize: 20,
            lineHeight: 1.3,
            letterSpacing: "0.03em",
            color: COLOR.ink,
          }}
        >
          {meta}
        </div>
      </div>
    </div>,
    {
      width: WIDTH,
      height: HEIGHT,
      fonts,
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    },
  );
}
