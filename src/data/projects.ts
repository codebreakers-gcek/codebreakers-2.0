import { developers } from "./devData";
import { clubLeads, coreLeads } from "./leadsData";
import { alumni } from "./alumniData";


export interface ProjectContributor {
  name: string;
  role: string;
  handle: string;
  image: string;
  url: string;
}

export interface ProjectArchitectureLayer {
  name: string;
  role: string;
  detail: string;
  modules: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  label: string;
  title: string;
  description: string;
  overview: string[];
  goals: string[];
  architecture: {
    client: ProjectArchitectureLayer;
    backend: ProjectArchitectureLayer;
    storage: string[];
  };
  tags: string[];
  technologySummary: { area: string; technologies: string; role: string }[];
  image: string;
  summary: string;
  github?: string;
  link?: string;
  contributors: ProjectContributor[];
}

const ALL_MEMBERS = [...coreLeads, ...clubLeads, ...developers, ...alumni];

function pickContributor(
  handle: string,
  roleOverride?: string,
): ProjectContributor | null {
  const member = ALL_MEMBERS.find(
    (m) => m.handle.toLowerCase() === handle.toLowerCase(),
  );
  if (!member) return null;
  const fallbackSubtitle =
    "subtitle" in member && typeof member.subtitle === "string"
      ? member.subtitle
      : "Contributor";
  return {
    name: member.title,
    role: roleOverride ?? fallbackSubtitle,
    handle: member.handle,
    image: member.image,
    url: member.socials?.github || member.url,
  };
}

function buildContributors(
  specs: Array<{ handle: string; role?: string }>,
): ProjectContributor[] {
  return specs
    .map(({ handle, role }) => pickContributor(handle, role))
    .filter((item): item is ProjectContributor => item !== null);
}

export const projects: ProjectItem[] = [
  {
  id: "01",
  slug: "hackverse-2026-event-platform",
  label: "HACKVERSE '26",
  title: "HACKVERSE '26 /\nEVENT PLATFORM",
  description:
    "The official website and event platform for HACKVERSE '26, CodeBreakers GCEK's state-level technology festival and hackathon, with event information, problem statements, team registration, participant tools, and results.",
  overview: [
    "HACKVERSE '26 is a three-day technology festival organized by CodeBreakers at Government College of Engineering Kalahandi. The event includes the flagship 24-hour Hack Nova hackathon, competitive programming, AI and technology showcases, and open-source projects.",
    "The website brings together event information, schedule, guidelines, FAQs, problem statements, prizes, winners, and organizer details. Participants can use the registration and team portals to manage their squad information and access event resources.",
    "The platform is built with Next.js App Router, React, and TypeScript. Its API routes support registration, authentication, team and admin tools, with Prisma and PostgreSQL for application data. The repository is configured for Vercel deployment.",
  ],
  goals: [
    "Give HACKVERSE '26 a central website for event information and announcements.",
    "Make the schedule, competition tracks, problem statements, guidelines, and results easy to find.",
    "Provide online registration and participant tools for teams and organizers.",
    "Support event administration, including team records, settings, and document workflows.",
    "Deliver a responsive, animated experience with event-themed visuals and accessible motion preferences.",
  ],
  architecture: {
    client: {
      name: "NEXT.JS APP",
      role: "Event Website & Participant Platform",
      detail:
        "App Router pages present event information, competition resources, participant tools, and organizer content",
      modules: [
        "Home & Event Overview",
        "Schedule, Guidelines & FAQs",
        "Problem Statements & Tracks",
        "Registration & Team Portals",
        "Winners, Documents & Contact",
        "Admin & Judging Pages",
      ],
    },
    backend: {
      name: "NEXT.JS API & PRISMA",
      role: "Authentication, Event Operations & Data",
      detail:
        "API routes handle authentication, registrations, team workflows, administration, settings, and document integrations",
      modules: [
        "Registration & Team APIs",
        "Better Auth Authentication",
        "Admin & Event Settings",
        "Problem Statement Services",
        "Google Drive Integration",
        "Email & Participant Documents",
      ],
    },
    storage: [
      "PostgreSQL database, configured for Supabase",
      "Prisma data access",
      "Google Drive document integration",
      "Repository-managed TypeScript event content",
      "Public event images and downloadable documents",
    ],
  },
  tags: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Framer Motion",
    "GSAP",
    "Lenis",
    "Better Auth",
    "Prisma",
    "PostgreSQL",
    "Supabase",
    "Vercel",
  ],
  technologySummary: [
    {
      area: "Web framework",
      technologies: "Next.js 16 App Router, React 19",
      role: "Event pages, participant portals, and server-rendered routes",
    },
    {
      area: "UI",
      technologies: "TypeScript, Tailwind CSS 4",
      role: "Responsive event pages and reusable interface components",
    },
    {
      area: "Motion & graphics",
      technologies: "Framer Motion, GSAP, Lenis",
      role: "Page transitions, interface animation, and smooth scrolling",
    },
    {
      area: "Authentication",
      technologies: "Better Auth",
      role: "User authentication and participant account access",
    },
    {
      area: "Data",
      technologies: "Prisma, PostgreSQL, Supabase",
      role: "Application data, including users, team registrations, and event settings",
    },
    {
      area: "Integrations",
      technologies: "Google Drive API, Resend",
      role: "Document workflows and transactional email",
    },
    {
      area: "Deployment",
      technologies: "Vercel",
      role: "Application hosting and deployment",
    },
  ],
  image: "https://res.cloudinary.com/dhyxx8qjf/image/upload/v1796503406/CodeBreakers_Presents_fdlyse.jpg",
  github: "https://github.com/codebreakers-gcek/hackverse2k26",
  link: "https://hackverse.codebreakersgcek.tech",
  summary:
    "HACKVERSE '26 is CodeBreakers GCEK's state-level technology festival and hackathon. This repository contains its public event website and participant platform, including event information, schedules, competition tracks, problem statements, team registration, participant tools, and results. The application uses Next.js, React, TypeScript, and Tailwind CSS, with API routes backed by Better Auth, Prisma, and PostgreSQL. It also integrates with Google Drive and Resend and is configured for Vercel deployment.",
  contributors: [
    ...buildContributors([
      {
        handle: "@gyanranjanpriyam",
        role: "Lead Developer",
      },
      {
        handle: "@prakash",
        role: "Frontend Developer",
      },
      {
        handle: "@codebydeepankar",
        role: "Backend Developer",
      },
    ]),
  ],
},
{
  id: "02",
  slug: "robosprano-2026-official-website",
  label: "ROBOSPRANO '26 Official Website",
  title: "ROBOSPRANO '26 /\nOFFICIAL WEBSITE",
  description:
    "The official event website and registration portal for ROBOSPRANO '26, Kilobots GCEK's robotics championship at Government College of Engineering Kalahandi.",
  overview: [
    "ROBOSPRANO '26 is the official event website for Kilobots GCEK's robotics championship. It introduces the event, its host organization, venue, and five robotics arenas: Robo War, Death Race, Robo Sumo, Robo Soccer, and Line Follower.",
    "Visitors can browse event details and specifications, learn about Kilobots and the host campus, view event information, and follow registration links to the relevant Google Forms.",
    "The site is built with Next.js App Router, React, and TypeScript. Event and page content is maintained in the repository; registration is handled by external Google Forms rather than a custom backend.",
  ],
  goals: [
    "Provide a central, official source of information for ROBOSPRANO '26.",
    "Present the five robotics arenas and their rules and specifications.",
    "Help participants find the correct registration form for each event.",
    "Introduce Kilobots GCEK, the host campus, sponsors, and event organizers.",
    "Deliver a responsive, accessible event experience across desktop and mobile.",
    "Make event information discoverable through search and social-sharing metadata.",
  ],
  architecture: {
    client: {
      name: "NEXT.JS EVENT WEBSITE",
      role: "Event Information, Arena Pages & Registration Portal",
      detail:
        "Responsive event pages for the championship, robotics arenas, host organization, venue, team, and registration links",
      modules: [
        "ROBOSPRANO '26 Landing Page",
        "Robotics Arena Listings & Details",
        "Event Specifications & Registration Links",
        "About Kilobots & GCEK",
        "Sponsors, Team & Contact Pages",
      ],
    },
    backend: {
      name: "STATIC EVENT DATA & EXTERNAL FORMS",
      role: "Event Content & Registration Handoff",
      detail:
        "Typed TypeScript data supplies event and site content; event registration links direct participants to Google Forms. This repository does not include a custom API or database.",
      modules: [
        "Typed Robotics Event Data",
        "Event Rules & Registration URLs",
        "Site Metadata & Structured Data",
        "Google Forms Registration",
      ],
    },
    storage: [
      "TypeScript event and site data",
      "Static assets in the public directory",
      "Google Forms for external registration submissions",
    ],
  },

  tags: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "GSAP",
    "Lenis",
    "Vercel",
  ],
  technologySummary: [
    {
      area: "Web framework",
      technologies: "Next.js 16 App Router",
      role: "Page routing, rendering, metadata, sitemap, and robots configuration",
    },
    {
      area: "UI",
      technologies: "React 19, TypeScript, Tailwind CSS 4",
      role: "Responsive event, arena, registration, and organization interfaces",
    },
    {
      area: "Motion",
      technologies: "Framer Motion, GSAP, Lenis",
      role: "Page transitions, interface animations, and smooth scrolling",
    },
    {
      area: "Event content",
      technologies: "Typed TypeScript data",
      role: "Robotics arena descriptions, specifications, and registration links",
    },
    {
      area: "Registration",
      technologies: "Google Forms",
      role: "External registration forms linked from event pages",
    },
    {
      area: "Analytics",
      technologies: "Vercel Analytics",
      role: "Website usage analytics",
    },
    {
      area: "Deployment",
      technologies: "Vercel configuration",
      role: "Production deployment configuration",
    },
  ],
  image: "https://res.cloudinary.com/dhyxx8qjf/image/upload/v1796538123/10_ft_6_ft_banner_1_n8cywj.jpg",
  github: "https://github.com/codebreakers-gcek/robosprano26",
  link: "https://robosprano.gcekbpatna.ac.in",

  summary:
    "ROBOSPRANO '26 is the official event website and registration portal for Kilobots GCEK's robotics championship at Government College of Engineering Kalahandi. The site presents five robotics arenas, event information, specifications, venue and organizer details, and links to event-specific Google Forms. Built with Next.js 16, React 19, and TypeScript, it uses static typed content, responsive UI, motion effects, SEO metadata, and Vercel Analytics; this repository contains no custom API or database.",
  contributors: [
    ...buildContributors([
      {
        handle: "@gyanranjanpriyam",
        role: "Lead Developer",
      },
      {
        handle: "@Prakash",
        role: "Website Developer",
      },
    ]),
  ],
},
  {
    id: "03",
    slug: "codebreakers-public-website",
    label: "Official Website",
    title: "CODEBREAKERS /\nPUBLIC WEBSITE",
    description:
      "The official public website for CodeBreakers GCEK, presenting the club, its events, learning domains, achievements, members, projects, and governance resources.",
    overview: [
      "The CodeBreakers Public Website is the community's official online presence for Government College of Engineering Kalahandi. It introduces the club, its technical domains and learning paths, and its work across hackathons, workshops, competitive coding, and open-source projects.",
      "Visitors can explore event archives, achievements, project showcases, and developer, leadership, and alumni directories, then find club contact details and related member platforms.",
      "The site also provides a legal and compliance center with privacy information and consent controls. It is built with Next.js App Router and TypeScript and is configured for Cloudflare Workers deployment through vinext, Vite, and Wrangler.",
    ],
    goals: [
      "Give CodeBreakers GCEK a central public website to introduce the club and its activities.",
      "Make events, learning domains, achievements, projects, and member directories easy to discover.",
      "Connect visitors with official contact channels and related CodeBreakers platforms.",
      "Provide a searchable home for public policies, privacy information, and consent choices.",
      "Deliver an accessible, responsive experience with motion preferences and theme-aware presentation.",
    ],
    architecture: {
      client: {
        name: "NEXT.JS APP",
        role: "Public Club Website & Interactive Directory",
        detail:
          "App Router pages present club information, events, projects, people, and public policies",
        modules: [
          "Home & Club Overview",
          "Events & Event Archives",
          "Projects & Achievements",
          "Developers, Leads & Alumni",
          "Legal & Contact Center",
        ],
      },
      backend: {
        name: "VINEXT & CLOUDFLARE WORKER",
        role: "App Routing, Metadata & Edge Delivery",
        detail:
          "The Worker serves the application and static assets, with routes for metadata, sitemap, and Open Graph images",
        modules: [
          "App Router",
          "Open Graph Image Route",
          "SEO Metadata & JSON-LD",
          "Sitemap & Robots",
          "Static Asset Delivery",
        ],
      },
      storage: [
        "Cloudflare Workers",
        "Cloudflare Static Assets",
        "Cloudflare Images binding",
        "Repository-managed TypeScript content",
        "Browser consent preferences",
      ],
    },
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "GSAP ScrollTrigger",
      "Lenis",
      "Cloudflare Workers",
      "vinext",
    ],
    technologySummary: [
      {
        area: "Web framework",
        technologies: "Next.js 16 App Router, vinext",
        role: "Public routes, page rendering, and Cloudflare Worker integration",
      },
      {
        area: "UI",
        technologies: "React 19, TypeScript, Tailwind CSS",
        role: "Responsive pages and reusable interactive components",
      },
      {
        area: "Motion & graphics",
        technologies: "GSAP ScrollTrigger, Lenis, WebGL shader components",
        role: "Scroll-linked presentation, smooth scrolling, and animated visual effects",
      },
      {
        area: "Interactive state",
        technologies: "Zustand",
        role: "Client-side state such as theme and consent preferences",
      },
      {
        area: "Edge deployment",
        technologies: "Cloudflare Workers, Vite, Wrangler",
        role: "Build, preview, and deploy the site and its static assets",
      },
      {
        area: "Public content",
        technologies: "TypeScript data modules",
        role: "Club profiles, events, projects, achievements, and legal documents",
      },
    ],
    image: "/assets/logo.png",
    github: "https://github.com/CodeBreakersGCEK",
    link: "https://www.cbgcek.dev",
    summary:
      "The CodeBreakers Public Website is the official public-facing site for the GCEK club. It brings together the club introduction, learning domains, events, achievements, project showcases, people directories, contact information, and legal resources. The repository uses Next.js, React, TypeScript, and Tailwind CSS, with GSAP and Lenis for interactive motion. Its deployment configuration targets Cloudflare Workers through vinext, Vite, and Wrangler.",
    contributors: [
       ...buildContributors([
        {
          handle: "@gyanranjanpriyam",
          role: "Lead Developer",
        },
      ]),
    ],
  },
  {
    id: "04",
    slug: "codebreakers-student-platform",
    label: "Student Development Platform",
    title: "CODEBREAKERS /\nSTUDENT PLATFORM",
    description:
      "A full-stack student development platform for learning activities, quizzes, attendance, points, roadmaps, project reviews, and administrative operations.",
    overview: [
      "CodeBreakers brings student profiles, learning activities, assessments, attendance, achievement points, and skill roadmaps together in one authenticated web application for the GCEK Bhawanipatna community.",
      "Students can track their progress, attempt quizzes, submit tasks and projects, build a resume, view their standing, and manage their profile. Administrators and co-administrators have dedicated tools for managing members, batches, attendance, quizzes, forms, tasks, points, and learning content.",
      "The platform combines a Next.js App Router interface with server-side application logic, PostgreSQL data managed through Prisma, and integrations for authentication, file storage, payments, email, and operational services.",
    ],
    goals: [
      "Give each student a central view of profile status, activity, points, assessments, and learning progress.",
      "Support structured learning through tasks, quizzes, achievements, and interactive roadmaps.",
      "Make attendance, participation, and point awards manageable and visible.",
      "Provide administrators with tools to manage members, batches, learning activities, forms, and results.",
      "Support project feedback and portfolio development through project submissions and a resume builder.",
      "Keep user-facing workflows and administrative operations in one role-aware application.",
    ],
    architecture: {
      client: {
        name: "NEXT.JS APP",
        role: "Student Portal, Quiz Experience & Admin Console",
        detail:
          "Authenticated dashboards for learning, activity tracking, assessments, profile management, and administration",
        modules: [
          "Student Dashboard",
          "Quizzes & Activities",
          "Learning Roadmaps",
          "Projects & Resume Builder",
          "Admin & Co-admin Console",
        ],
      },
      backend: {
        name: "NEXT.JS API & PRISMA SERVICES",
        role: "Identity, Learning Data & Platform Operations",
        detail:
          "Server actions and API routes connect user workflows to PostgreSQL and external service integrations",
        modules: [
          "Authentication & Profiles",
          "Attendance, Tasks & Points",
          "Quiz Delivery & Results",
          "Forms, Payments & Receipts",
          "Project Reviews & Administration",
        ],
      },
      storage: [
        "PostgreSQL",
        "Prisma ORM",
        "Supabase services",
        "S3-compatible object storage",
        "Google Drive integration",
      ],
    },

    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "AWS S3",
      "Razorpay",
    ],
    technologySummary: [
      {
        area: "Web framework",
        technologies: "Next.js 16 App Router",
        role: "Pages, server rendering, server actions, and API routes",
      },
      {
        area: "UI",
        technologies: "React 19, TypeScript, Tailwind CSS, Radix UI",
        role: "Interactive student and administration interfaces",
      },
      {
        area: "Data",
        technologies: "PostgreSQL, Prisma",
        role: "Relational persistence and typed data access",
      },
      {
        area: "Authentication",
        technologies: "Better Auth",
        role: "Accounts, sessions, and verification workflows",
      },
      {
        area: "Storage",
        technologies: "S3-compatible storage, Google Drive",
        role: "Profile/media uploads and form files",
      },
      {
        area: "Assessments",
        technologies: "Internal quiz engine and external quiz-system routes",
        role: "Quiz authoring, attempts, results, and kiosk workflows",
      },
      {
        area: "Payments",
        technologies: "Razorpay integration",
        role: "Payment order and verification workflows",
      },
      {
        area: "Supporting services",
        technologies: "Supabase, Redis, Pusher, Nodemailer, Arcjet",
        role: "Data/service integrations, caching, updates, email, and protection",
      },
      {
        area: "Deployment",
        technologies: "Vercel configuration",
        role: "Production build and API function configuration",
      },
    ],
    image: "https://res.cloudinary.com/dhyxx8qjf/image/upload/v1796500298/Screenshot_2026-12-06_012129_wfxygw.png",
    github: "https://github.com/codebreakers-gcek/codebreakersgcek",
    link: "https://apps.cbgcek.dev/login",

    summary:
      "CodeBreakers is a student development and administration platform, not the TechFest registration system. Its primary experience combines student identity and progress tracking with attendance, point-bearing activities, tasks, quizzes, roadmaps, project reviews, and resume creation. Staff can manage members, batches, activities, assessments, forms, and operational settings through dedicated admin workspaces. A Next.js and TypeScript application connects these workflows to PostgreSQL/Prisma and supporting services for authentication, uploads, payments, email, and live updates.",
    contributors: [
      ...buildContributors([
        {
          handle: "@gyanranjanpriyam",
          role: "Lead Developer & Architect",
        },
        {
          handle: "@Smrutiranjan8895",
          role: "Frontend Developer",
        },
        {
          handle: "@Prakash",
          role: "Frontend Developer",
        },
        {
          handle: "@codebydeepankar",
          role: "Backend Developer",
        },
      ]),
    ],
  },
  {
  id: "05",
  slug: "insprano-2025-official-website",
  label: "Insprano 2025 Official Website",
  title: "INSPRANO '25 /\nOFFICIAL WEBSITE",
  description:
    "The official website for Insprano 2025, GCEK's technical festival, featuring event information, competitions, workshops, and festival updates.",
  overview: [
    "Insprano 2025 is the official website for Government College of Engineering Kalahandi's technical festival. The site introduces the festival and presents its events, theme, sponsors, FAQs, leadership, and contact information.",
    "Visitors can browse events by category, view event details such as rules, schedules, venue, team size, and registration links, and learn more about the festival and its organizers.",
    "The site is built as a React and TypeScript single-page application with Vite. Event data is stored in the repository as JSON and loaded locally during development or from the repository's raw GitHub URL in production; this repository does not include a custom API or database.",
  ],
  goals: [
    "Provide a central official source of information about Insprano 2025.",
    "Showcase technical events, robotics competitions, hackathons, gaming, and college events.",
    "Help visitors find event rules, schedules, venues, team details, and registration links.",
    "Introduce the festival's theme, sponsors, leadership, and organizing team.",
    "Deliver a responsive, animated experience for festival visitors.",
    "Make festival pages and events discoverable through search and social-sharing metadata.",
  ],
  architecture: {
    client: {
      name: "REACT FESTIVAL WEBSITE",
      role: "Festival Information, Event Browsing & Registration Handoff",
      detail:
        "A single-page website with festival landing, about, events, event detail, leadership, and contact pages",
      modules: [
        "Insprano 2025 Landing Page",
        "Event Listings & Category Filters",
        "Event Details & Registration Links",
        "Festival About, Theme & FAQs",
        "Sponsors, Leadership & Contact Pages",
      ],
    },
    backend: {
      name: "JSON EVENT DATA & EXTERNAL REGISTRATION",
      role: "Event Content & Registration Handoff",
      detail:
        "Event information is maintained in a repository JSON file and loaded by the frontend. Registration links are provided with event data; this repository does not include a custom API or database.",
      modules: [
        "JSON Event Catalogue",
        "Event Rules, Schedules & Details",
        "Event Registration Links",
        "Page Metadata & Structured Data",
      ],
    },
    storage: [
      "Event information in src/data/events.json",
      "Static images, event artwork, logos, and 3D assets in the public directory",
      "Registration destinations supplied through event data",
    ],
  },

  tags: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Framer Motion",
    "Three.js",
    "React Three Fiber",
    "React Router",
    "Vercel",
  ],
  technologySummary: [
    {
      area: "Build tooling",
      technologies: "Vite 6, TypeScript 5",
      role: "Frontend development server, production builds, and static site bundling",
    },
    {
      area: "UI",
      technologies: "React 18, Tailwind CSS 4",
      role: "Festival pages, reusable components, and responsive interfaces",
    },
    {
      area: "Routing",
      technologies: "React Router DOM 7",
      role: "Client-side navigation for festival, event, and organization pages",
    },
    {
      area: "Motion & 3D",
      technologies: "Framer Motion, Three.js, React Three Fiber, Drei, React Three Postprocessing",
      role: "Interface animation and the interactive 3D landing-page experience",
    },
    {
      area: "Event content",
      technologies: "JSON, TypeScript",
      role: "Event descriptions, categories, rules, schedules, and registration links",
    },
    {
      area: "Metadata",
      technologies: "React Helmet Async, Schema.org structured data",
      role: "Page titles, descriptions, social metadata, and event structured data",
    },
    {
      area: "Icons",
      technologies: "Lucide React",
      role: "Interface icons for navigation, event details, and controls",
    },
    {
      area: "Deployment",
      technologies: "Vercel configuration",
      role: "Static-site routing and asset content-type configuration",
    },
  ],
  image: "https://res.cloudinary.com/dhyxx8qjf/image/upload/v1796501515/Screenshot_2026-12-06_014144_nd3eef.png",
  github: "https://github.com/codebreakers-gcek/techfest-2025-frontend",
  link: "https://www.insprano.netlify.app",

  summary:
    "Insprano 2025 is the official website for GCEK's technical festival. It introduces the festival and its organizers, and lets visitors browse categorized events, event details, rules, schedules, venues, and registration links. Built with React 18, TypeScript, Vite, and Tailwind CSS, the site also uses Framer Motion and a Three.js-based landing-page experience. Event information is maintained in repository JSON; the project does not include a custom API or database.",
  contributors: [
    ...buildContributors([
      {
        handle: "@biswajitpodili",
        role: "Lead Developer",
      },
      {
        handle: "@sambhunathmeher",
        role: "Frontend Developer",
      },
    ]),
  ],
},
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
