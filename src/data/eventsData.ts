import {
  HackathonImageLinks,
  IdeationImageLinks,
  SessionImageLinks,
} from "./galleryItems";

export interface EventStat {
  label: string;
  value: string;
  unit: string;
}

export interface EventOverviewItem {
  label: string;
  value: string;
  subtext: string;
  highlight?: boolean;
}

export interface EventAdvantage {
  title: string;
  description: string;
  tag?: string;
}

export interface EventTrack {
  title: string;
  tag: string;
  description: string;
}

export interface CodeBreakersEvent {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  badge?: string;
  accent: string;
  heroImage: string;
  shortDescription: string;
  description: string[];
  tagline: string;
  statsSummary: string;
  highlights: string[];
  stats: EventStat[];
  overview: EventOverviewItem[];
  advantagesTitle: string;
  advantages: EventAdvantage[];
  tracks?: EventTrack[];
  galleryTitle: string;
  galleryImages: string[];
  ctaHeading: string;
  ctaDescription: string;
  statusLabel: string;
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
}

export const codebreakersEvents: CodeBreakersEvent[] = [
  {
    slug: "hackverse",
    title: "HackVerse'26",
    subtitle: "Flagship 24-Hour Hackathon",
    category: "Flagship Event",
    badge: "COMPLETED",
    accent: "var(--brand-red)",
    heroImage:
      "https://res.cloudinary.com/dhyxx8qjf/image/upload/v1796503406/CodeBreakers_Presents_fdlyse.jpg",
    shortDescription:
      "Western Odisha's premier 24-hour hackathon bringing together passionate developers to build real-world software applications, AI models, and groundbreaking tech prototypes.",
    description: [
      "Welcome to HackVerse — the marquee 24-hour hackathon organized by CodeBreakers GCEK. Gather your crew of builders, designers, and innovators to transform revolutionary ideas into production-ready software.",
      "Compete against the brightest minds from across the region, solve complex engineering challenges, and seize national acclaim.",
    ],
    tagline:
      "Registrations are officially CLOSED now. See you next year with new idea and vibes!",
    statsSummary: "24-Hour Hackathon",
    highlights: [
      "24-Hour Sprint",
      "₹1,00,000+ Prize Pool",
      "Industry Mentorship & Swags",
    ],
    stats: [
      { label: "Duration", value: "24", unit: "HRS" },
      { label: "Teams", value: "60+", unit: "TEAMS" },
      { label: "Prizes", value: "100K+", unit: "POOL" },
    ],
    overview: [
      {
        label: "Organized By",
        value: "CodeBreakers",
        subtext: "Government College of Engineering, Kalahandi",
      },
      {
        label: "Edition",
        value: "2026 Edition",
        subtext: "Western Odisha's Flagship Hackathon",
      },
      {
        label: "Status",
        value: "Live Now",
        subtext: "Official Portal Open",
        highlight: true,
      },
    ],
    advantagesTitle: "Hackathon Specifications",
    advantages: [
      {
        title: "₹35K+ Value Pool",
        description:
          "Cash prizes, cloud credits, premium API access, and sponsored bounties for top teams.",
      },
      {
        title: "24 Hours of Intense Sprint",
        description:
          "Non-stop overnight building with complimentary refreshments, hacking spaces, and internet.",
      },
      {
        title: "Expert Tech Mentorship",
        description:
          "Direct 1-on-1 guidance from seasoned software engineers, founders, and industry leaders.",
      },
      {
        title: "Exclusive Swag Kits & Certificates",
        description:
          "Custom hackathon T-shirts, stickers, certificates, and badges for all participants.",
      },
    ],
    tracks: [
      {
        title: "AI & Intelligent Systems",
        tag: "Flagship Track",
        description:
          "Architect next-gen generative AI applications, autonomous agents, computer vision systems, or NLP solutions tackling real-world challenges.",
      },
      {
        title: "Web3 & Decentralized Apps",
        tag: "Blockchain",
        description:
          "Build secure smart contracts, DeFi platforms, decentralized governance protocols, or verifiable digital identity layers.",
      },
      {
        title: "Next-Gen Fullstack & Mobile",
        tag: "Software",
        description:
          "Create lightning-fast web applications, mobile ecosystems, developer tooling, or cloud-native infrastructure with high-scale architecture.",
      },
      {
        title: "Open Innovation & Cyber Tech",
        tag: "Innovation",
        description:
          "Push boundaries across IoT hardware, cybersecurity defenses, climate tech, healthcare tech, or innovative student-led concepts.",
      },
    ],
    galleryTitle: "Previous Editions & Memories",
    galleryImages: HackathonImageLinks,
    ctaHeading: "Ready to conquer HackVerse'26?",
    ctaDescription:
      "Join teams from across colleges, showcase your technical prowess, and make your mark in Western Odisha's grandest hackathon.",
    statusLabel: "Official Portal Ready",
    primaryAction: {
      label: "Enter HackVerse Portal",
      href: "https://hackverse.cbgcek.dev",
      external: true,
    },
    secondaryAction: {
      label: "Explore Problem Statements",
      href: "https://hackverse.cbgcek.dev/problem-statements",
      external: true,
    },
  },
  {
    slug: "sessions",
    title: "Tech Talks & Sessions",
    subtitle: "Interactive Knowledge Series",
    category: "Knowledge & Skills",
    badge: "Active",
    accent: "var(--brand-sky)",
    heroImage:
      "https://res.cloudinary.com/dw47ib0sh/image/upload/v1764667955/dt7bwe0kntn3dzkk1t5z.jpg",
    shortDescription:
      "Technical workshops, expert lectures, and hands-on coding sessions focused on modern software engineering, web development, cloud computing, and emerging tech.",
    description: [
      "Join our interactive technical sessions designed to expand your knowledge and skills. Learn from industry experts, experienced developers, and thought leaders about the latest technologies, best practices, and emerging trends in software development.",
    ],
    tagline: "Regular sessions to keep you updated with the tech world!",
    statsSummary: "20+ Sessions Conducted",
    highlights: [
      "Expert Speaker Talks",
      "Hands-on Coding Labs",
      "Interactive Q&A",
    ],
    stats: [
      { label: "Duration", value: "1-2", unit: "HRS" },
      { label: "Frequency", value: "MONTHLY", unit: "CADENCE" },
      { label: "Format", value: "HYBRID", unit: "MODE" },
    ],
    overview: [
      {
        label: "Organized By",
        value: "CodeBreakers",
        subtext: "Government College of Engineering, Kalahandi",
      },
      {
        label: "Type",
        value: "Knowledge Series",
        subtext: "Regular Technical Sessions",
      },
      {
        label: "Status",
        value: "Active",
        subtext: "Ongoing Initiative",
        highlight: true,
      },
    ],
    advantagesTitle: "Why Attend",
    advantages: [
      {
        title: "Expert Knowledge",
        description:
          "Learn from industry professionals and experienced developers. Gain insights into real-world applications and best practices.",
      },
      {
        title: "Latest Technologies",
        description:
          "Stay updated with emerging technologies and industry trends. Explore new frameworks, tools, and development methodologies.",
      },
      {
        title: "Interactive Learning",
        description:
          "Engage in hands-on demonstrations and Q&A sessions. Collaborate with peers and clarify your doubts directly with experts.",
      },
      {
        title: "Skill Development",
        description:
          "Enhance your technical skills and broaden your knowledge base. Build a strong foundation for your career growth in tech.",
      },
    ],
    galleryTitle: "Past Sessions Archive",
    galleryImages: SessionImageLinks,
    ctaHeading: "Join the community",
    ctaDescription:
      "Stay connected with CodeBreakers for upcoming tech sessions, workshops, and learning opportunities.",
    statusLabel: "Open to All",
    primaryAction: {
      label: "Join via Member Portal",
      href: "https://apps.cbgcek.dev/login",
      external: true,
    },
  },
  {
    slug: "ideathon",
    title: "Ideathon Competitions",
    subtitle: "Innovation & Product Pitching",
    category: "Innovation",
    accent: "var(--brand-ember)",
    heroImage:
      "https://res.cloudinary.com/dhyxx8qjf/image/upload/v1764750684/ideation-23_dcdgog.jpg",
    shortDescription:
      "Technical innovation competitions where teams pitch creative solutions, present product prototypes, and showcase technical architectures to expert panels.",
    description: [
      "Transform your innovative ideas into reality at our premier ideathon event. Pitch your groundbreaking concepts, receive expert feedback, and compete for recognition and prizes. Whether you're a visionary entrepreneur or a creative problem solver, Ideathon provides the perfect platform to showcase your ideas.",
    ],
    tagline: "The best ideas deserve to be heard and rewarded!",
    statsSummary: "Annual Tech Pitch",
    highlights: [
      "Product Pitching",
      "Architecture Design",
      "Mentorship & Feedback",
    ],
    stats: [
      { label: "Teams", value: "40+", unit: "MAX" },
      { label: "Prizes", value: "10K+", unit: "POOL" },
      { label: "Format", value: "PITCH", unit: "LIVE" },
    ],
    overview: [
      {
        label: "Organized By",
        value: "CodeBreakers",
        subtext: "Government College of Engineering, Kalahandi",
      },
      {
        label: "Part Of",
        value: "INSPRANO",
        subtext: "Annual Technical Festival",
      },
      {
        label: "Status",
        value: "Upcoming",
        subtext: "Registration Opens Soon",
        highlight: true,
      },
    ],
    advantagesTitle: "Why Participate",
    advantages: [
      {
        title: "Idea Validation",
        description:
          "Get your ideas validated by industry experts and experienced mentors. Receive constructive feedback to refine your concepts.",
      },
      {
        title: "Pitch Perfection",
        description:
          "Develop and enhance your pitching skills. Learn how to present ideas effectively to investors, clients, and stakeholders.",
      },
      {
        title: "Networking",
        description:
          "Connect with fellow innovators, entrepreneurs, and industry professionals. Build valuable relationships for future collaborations.",
      },
      {
        title: "Rewards & Recognition",
        description:
          "Win exciting prizes and gain recognition for your innovative thinking. Get a platform to launch your entrepreneurial journey.",
      },
    ],
    galleryTitle: "Past Editions Archive",
    galleryImages: IdeationImageLinks,
    ctaHeading: "Ready to innovate?",
    ctaDescription:
      "Secure your spot in Ideathon and turn your ideas into reality. Registration opens soon!",
    statusLabel: "INSPRANO TechFest Edition",
    primaryAction: {
      label: "Register on Member Portal",
      href: "https://apps.cbgcek.dev/login",
      external: true,
    },
  },
];

export function getEventBySlug(slug: string): CodeBreakersEvent | undefined {
  return codebreakersEvents.find((event) => event.slug === slug);
}
