import type { Metadata, Viewport } from "next";
import { Handjet, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";

import {
  CORE_KEYWORDS,
  DEFAULT_ROBOTS,
  GCEK_GEO,
  ogImage,
  SITE_DEFAULT_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

import Providers from "@/components/layout/Providers";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_DEFAULT_TITLE,
    template: "%s | CodeBreakers GCEK",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  referrer: "origin-when-cross-origin",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: "Government College of Engineering Kalahandi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "Education",
  alternates: { canonical: SITE_URL },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/codebreakers-logo.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/codebreakers-logo.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  keywords: CORE_KEYWORDS,
  robots: DEFAULT_ROBOTS,
  other: {
    "geo.region": "IN-OR",
    "geo.placename": "Bhawanipatna, Kalahandi, Odisha",
    "geo.position": `${GCEK_GEO.latitude};${GCEK_GEO.longitude}`,
    ICBM: `${GCEK_GEO.latitude}, ${GCEK_GEO.longitude}`,
  },
  verification: {
    google: [
      "google4606fd743fa15671",
      "ucN_lfsJuYafe9LAGSLaZh5BTxzi1RyMeck0CVm_pmA",
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: SITE_DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: ogImage(SITE_NAME),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@codebreakers_gcek",
    site: "@codebreakers_gcek",
    images: [ogImage(SITE_NAME)],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04070d" },
    { media: "(prefers-color-scheme: light)", color: "#f7faff" },
  ],
};

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hanken-grotesk",
});

const handjet = Handjet({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-handjet",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

const THEME_INIT_SCRIPT = `(function(){try{var m=document.cookie.match(/(?:^|; )theme=(light|dark)/);var t=m?m[1]:localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

const cfWebAnalyticsToken = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${hankenGrotesk.variable} ${handjet.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <Providers>{children}</Providers>
        {cfWebAnalyticsToken ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfWebAnalyticsToken })}
          />
        ) : null}
      </body>
    </html>
  );
}
