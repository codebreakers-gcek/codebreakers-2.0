import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.cbgcek.dev"
).replace(/\/+$/, "");
export const SITE_NAME = "CodeBreakers GCEK";
export const SITE_SHORT_NAME = "CodeBreakers";
export const SITE_DEFAULT_TITLE =
  "CodeBreakers GCEK | Official Coding & Technology Club of GCE Kalahandi";
export const SITE_DESCRIPTION =
  "CodeBreakers is the official Coding & Technology Club of Government College of Engineering Kalahandi (GCEK), Odisha. Explore coding, programming, hackathons, HackVerse, technical events, workshops, innovation and student developer communities.";
export const CLUB_EMAIL = "cse.codebreaker@gcekbpatna.ac.in";
export const CLUB_ALT_EMAIL = "codebreakersgcekalahandi@gmail.com";
export const EXTERNAL_PORTAL_URL = "https://apps.cbgcek.dev/login";
export const EXTERNAL_HACKVERSE_URL = "https://hackverse.cbgcek.dev";
export const COLLEGE_URL = "https://www.gcekbpatna.ac.in";

export const GCEK_ADDRESS = {
  streetAddress: "Government College of Engineering Kalahandi",
  addressLocality: "Bhawanipatna",
  addressRegion: "Kalahandi, Odisha",
  postalCode: "766002",
  addressCountry: "IN",
} as const;

export const GCEK_GEO = {
  latitude: 19.914382,
  longitude: 83.10373,
} as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/codebreakers-gcek",
  instagram: "https://www.instagram.com/gcek.codebreakers",
  linkedin: "https://linkedin.com/company/codebreakers-gce-kalahandi",
  discord: "https://discord.gg/codebreakersgcek",
  twitter: "https://twitter.com/codebreakersgcek",
} as const;

export const SOCIAL_PROFILES = [
  SOCIAL_LINKS.github,
  SOCIAL_LINKS.instagram,
  SOCIAL_LINKS.linkedin,
  SOCIAL_LINKS.twitter,
] as const;

export const CORE_KEYWORDS: string[] = [
  // Brand keywords
  "CodeBreakers",
  "CodeBreakers GCEK",
  "CodeBreakers GCE Kalahandi",
  "CodeBreakers Government College of Engineering Kalahandi",
  "CodeBreakers Odisha",
  "CodeBreakers Coding Club",
  "CodeBreakers Technology Club",
  "CodeBreakers GCEK Odisha",
  "CodeBreakers Bhawanipatna",
  "GCEK CodeBreakers",
  "GCEK Coding Community",

  // College keywords
  "GCEK",
  "GCE Kalahandi",
  "Government College of Engineering Kalahandi",
  "Government College of Engineering Bhawanipatna",
  "GCE Kalahandi Odisha",
  "GCEK Bhawanipatna",
  "Engineering College Kalahandi",
  "Kalahandi Engineering College",
  "GCEK Computer Science",
  "GCEK CSE Department",
  "GCEK Technical Club",
  "GCEK Student Community",
  "GCEK Student Developers",
  "GCEK Technical Events",

  // Odisha coding club keywords
  "coding club in Odisha",
  "best coding club in Odisha",
  "top coding club in Odisha",
  "coding clubs in Odisha",
  "programming club in Odisha",
  "technology club in Odisha",
  "technical club in Odisha",
  "developer community in Odisha",
  "student coding community Odisha",
  "coding community Odisha",
  "software developer community Odisha",
  "engineering coding club Odisha",
  "college coding clubs Odisha",
  "coding club in engineering colleges Odisha",
  "IT clubs in Odisha",
  "computer science clubs Odisha",
  "student developer clubs Odisha",
  "tech communities in Odisha",
  "coding organizations Odisha",
  "technical societies Odisha",

  // Kalahandi and Western Odisha keywords
  "coding club in Kalahandi",
  "programming club Kalahandi",
  "coding community Kalahandi",
  "technology club Kalahandi",
  "tech community Kalahandi",
  "developer community Kalahandi",
  "coding classes Kalahandi",
  "learn coding in Kalahandi",
  "coding events Kalahandi",
  "hackathon Kalahandi",
  "technical events Kalahandi",
  "coding club Bhawanipatna",
  "programming Bhawanipatna",
  "tech events Bhawanipatna",
  "coding club Western Odisha",
  "developer community Western Odisha",
  "technology community Western Odisha",

  // Programming and development
  "learn programming",
  "learn coding",
  "coding for beginners",
  "programming for students",
  "competitive programming",
  "competitive coding",
  "coding competitions",
  "programming contests",
  "data structures and algorithms",
  "DSA practice",
  "problem solving programming",
  "software development",
  "web development",
  "frontend development",
  "backend development",
  "full stack development",
  "app development",
  "mobile app development",
  "open source development",
  "GitHub student community",
  "student software developers",
  "developer skills",
  "programming workshops",
  "coding workshops",
  "coding bootcamp",
  "learn JavaScript",
  "learn Python",
  "learn C programming",
  "learn C++ programming",
  "learn React",
  "learn Next.js",
  "learn web development",

  // Hackathons and competitions
  "hackathon Odisha",
  "hackathons in Odisha",
  "Odisha hackathon 2026",
  "college hackathon Odisha",
  "engineering hackathon Odisha",
  "student hackathon Odisha",
  "24 hour hackathon Odisha",
  "36 hour hackathon Odisha",
  "national level hackathon Odisha",
  "state level hackathon Odisha",
  "coding hackathon",
  "software hackathon",
  "innovation hackathon",
  "student coding competitions",
  "college coding competitions",
  "technical competitions Odisha",
  "hackathon for engineering students",
  "hackathon opportunities for students",
  "hackathon registration Odisha",
  "hackathon events Odisha",

  // HackVerse keywords
  "HackVerse",
  "HackVerse 26",
  "HackVerse GCEK",
  "HackVerse Odisha",
  "HackVerse hackathon",
  "HackVerse GCE Kalahandi",
  "HackVerse Bhawanipatna",
  "HackVerse coding competition",
  "HackVerse registration",
  "CodeBreakers HackVerse",
  "HackVerse technical event",

  // Technology and innovation
  "technology community",
  "student technology community",
  "innovation club",
  "technology innovation Odisha",
  "engineering innovation",
  "student innovation community",
  "technology enthusiasts Odisha",
  "emerging technologies",
  "artificial intelligence workshops",
  "AI community Odisha",
  "machine learning community",
  "robotics club Odisha",
  "robotics GCEK",
  "robotics workshops",
  "IoT projects",
  "Internet of Things workshops",
  "cybersecurity community",
  "cloud computing workshops",
  "tech project development",
  "student tech projects",
  "engineering project collaboration",

  // Events and learning
  "technical events Odisha",
  "college technical events",
  "coding events for students",
  "programming workshops Odisha",
  "technology workshops Odisha",
  "tech seminars Odisha",
  "developer meetups Odisha",
  "student tech meetups",
  "coding seminars",
  "technical quizzes",
  "tech quiz competitions",
  "project exhibitions",
  "project collaboration",
  "peer learning programming",
  "student mentorship programming",
  "coding mentorship",
  "technical skill development",
  "engineering student activities",
  "college tech festivals",

  // Student and career keywords
  "engineering students Odisha",
  "computer science students Odisha",
  "IT students Odisha",
  "student developers India",
  "college developer community",
  "student programmers India",
  "coding opportunities for students",
  "software development for students",
  "tech career development",
  "developer networking",
  "student tech leadership",
  "programming community for beginners",
  "coding resources for college students",
  "software engineering community India",
  "college coding society",
  "student tech organization",

  // Regional and national discovery
  "coding club India",
  "best coding clubs in India",
  "programming clubs India",
  "engineering tech clubs India",
  "college developer communities India",
  "student coding organizations India",
  "technology clubs for engineering students",
  "hackathon communities India",
  "student innovation clubs India",
  "technical societies in engineering colleges",
];

export const DEFAULT_ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export function canonicalUrl(path: string): string {
  const clean = path.trim();
  if (!clean || clean === "/") return SITE_URL;
  if (/^https?:\/\//i.test(clean)) return clean.replace(/\/+$/, "");
  const normalized = clean.startsWith("/") ? clean : `/${clean}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function absoluteUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value, SITE_URL);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

export function plainText(
  value: string,
  fallback: string,
  limit = 160,
): string {
  const text = value
    .replace(/<[^>]*>/g, " ")
    .replace(/[#*_>`~\[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const resolved = text || fallback;
  return resolved.length <= limit
    ? resolved
    : `${resolved.slice(0, limit - 1).trimEnd()}…`;
}

export type OgImageOptions = {
  media?: string | null;
  kicker?: string | null;
  meta?: string | null;
};

export function ogImage(title: string, options?: OgImageOptions): string {
  const stored = absoluteUrl(options?.media);
  if (stored) return stored;

  const params = new URLSearchParams({ title });
  if (options?.kicker) params.set("kicker", options.kicker);
  if (options?.meta) params.set("meta", options.meta);
  return `${SITE_URL}/api/og?${params.toString()}`;
}

export interface GenerateSEOOptions {
  title: string;
  description?: string;
  path?: string;
  canonical?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
  image?: string;
  kicker?: string;
  meta?: string;
  publishedTime?: string;
  modifiedTime?: string;
  robots?: Metadata["robots"];
}

export function generateSEO({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  canonical,
  keywords,
  noIndex = false,
  type = "website",
  image,
  kicker,
  meta,
  publishedTime,
  modifiedTime,
  robots,
}: GenerateSEOOptions): Metadata {
  const url = canonicalUrl(canonical ?? path);
  const defaultMeta =
    path === "/" || !path ? "GCE Kalahandi · cbgcek.dev" : `cbgcek.dev${path}`;
  const preview =
    absoluteUrl(image) ??
    ogImage(title, {
      kicker: kicker ?? "Official Coding Club",
      meta: meta ?? defaultMeta,
    });
  const resolvedRobots: Metadata["robots"] = noIndex
    ? { index: false, follow: false }
    : (robots ?? DEFAULT_ROBOTS);

  return {
    title,
    description,
    keywords: keywords ?? CORE_KEYWORDS,
    alternates: { canonical: url },
    robots: resolvedRobots,
    openGraph: {
      type,
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [
        {
          url: preview,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: title,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@codebreakers_gcek",
      site: "@codebreakers_gcek",
      images: [preview],
    },
  };
}

export function pageMetadata(options: GenerateSEOOptions): Metadata {
  return generateSEO(options);
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: [
      "CodeBreakers",
      "CodeBreakers GCE Kalahandi",
      "Coding Club of GCE Kalahandi",
    ],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/codebreakers-logo.png`,
      width: 512,
      height: 512,
    },
    email: CLUB_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      email: CLUB_EMAIL,
      contactType: "General Inquiry",
    },
    foundingDate: "2017",
    foundingLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", ...GCEK_ADDRESS },
    },
    description: SITE_DESCRIPTION,
    address: { "@type": "PostalAddress", ...GCEK_ADDRESS },
    location: {
      "@type": "Place",
      name: "Government College of Engineering Kalahandi",
      address: { "@type": "PostalAddress", ...GCEK_ADDRESS },
      geo: {
        "@type": "GeoCoordinates",
        latitude: GCEK_GEO.latitude,
        longitude: GCEK_GEO.longitude,
      },
    },
    areaServed: [
      { "@type": "City", name: "Bhawanipatna" },
      { "@type": "AdministrativeArea", name: "Kalahandi" },
      { "@type": "State", name: "Odisha" },
      { "@type": "Country", name: "India" },
    ],
    knowsAbout: [
      "Software Engineering",
      "Web Development",
      "Mobile App Development",
      "Artificial Intelligence",
      "Machine Learning",
      "Cloud Computing",
      "DevOps",
      "Competitive Programming",
      "UI/UX Design",
      "Hackathons",
    ],
    parentOrganization: {
      "@type": "EducationalOrganization",
      name: "Government College of Engineering Kalahandi",
      url: COLLEGE_URL,
      address: { "@type": "PostalAddress", ...GCEK_ADDRESS },
    },
    sameAs: [...SOCIAL_PROFILES],
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
