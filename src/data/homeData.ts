export const MARQUEE_TOPICS = [
  "web development",
  "mobile development",
  "machine learning",
  "cloud computing",
  "devops",
  "ui/ux design",
  "competitive programming",
  "hackathons",
  "open source",
  "cybersecurity",
] as const;

export interface TechnicalDomain {
  id: string;
  index: string;
  name: string;
  symbol: string;
  description: string;
  barColor: string;
  accentColor: string;
}

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    id: "ai-ml",
    index: "01",
    name: "AI & Machine Learning",
    symbol: "AI",
    description:
      "With expertise spanning from AI algorithms and ML models to reinforcement learning, we're well-equipped to tackle the future.",
    barColor: "var(--module-ml-bar)",
    accentColor: "var(--module-ml-accent)",
  },
  {
    id: "devops",
    index: "02",
    name: "DevOps",
    symbol: "∞",
    description:
      "Streamlining development and operations through CI/CD pipelines, automation, and container orchestration for continuous delivery.",
    barColor: "var(--module-cp-bar)",
    accentColor: "var(--module-cp-accent)",
  },
  {
    id: "web-development",
    index: "03",
    name: "Web Development",
    symbol: "</>",
    description:
      "Building responsive, modern web applications with cutting-edge frameworks and best practices for optimal user experiences.",
    barColor: "var(--module-software-bar)",
    accentColor: "var(--module-software-accent)",
  },
  {
    id: "cloud-computing",
    index: "04",
    name: "Cloud Computing",
    symbol: "☁",
    description:
      "Leveraging AWS, Azure, and GCP to build scalable, distributed systems with serverless architectures and microservices.",
    barColor: "var(--module-security-bar)",
    accentColor: "var(--module-security-accent)",
  },
  {
    id: "ui-ux-design",
    index: "05",
    name: "UI/UX Design",
    symbol: "✦",
    description:
      "Creating intuitive, beautiful interfaces that prioritize user experience through research-driven design and prototyping.",
    barColor: "var(--module-design-bar)",
    accentColor: "var(--module-design-accent)",
  },
  {
    id: "mobile-development",
    index: "06",
    name: "Mobile Development",
    symbol: "010",
    description:
      "Developing native and cross-platform mobile applications for iOS and Android with seamless performance and engaging UX.",
    barColor: "var(--module-ml-bar)",
    accentColor: "var(--module-ml-accent)",
  },
];

export interface LearningPathStep {
  index: string;
  title: string;
  tag: string;
  accent: string;
  description: string;
}

export const LEARNING_PATH_STEPS: LearningPathStep[] = [
  {
    index: "01",
    title: "Foundations",
    tag: "Start Here",
    accent: "var(--module-software-accent)",
    description:
      "Master the fundamentals of programming, data structures, algorithms, and computer science principles.",
  },
  {
    index: "02",
    title: "Build Projects",
    tag: "Hands On",
    accent: "var(--module-security-accent)",
    description:
      "Hands-on experience building real-world applications, from web apps to mobile solutions and games.",
  },
  {
    index: "03",
    title: "Code Reviews",
    tag: "Feedback",
    accent: "var(--module-ml-accent)",
    description:
      "Learn best practices through peer reviews, constructive feedback, and collaborative code improvement.",
  },
  {
    index: "04",
    title: "Team Sprints",
    tag: "Collab",
    accent: "var(--module-cp-accent)",
    description:
      "Collaborate in agile teams, participate in hackathons, and work on projects with fellow CodeBreakers.",
  },
  {
    index: "05",
    title: "Ship & Demo",
    tag: "Results",
    accent: "var(--module-design-accent)",
    description:
      "Deploy your projects, present to the community, and showcase your work at college events and fests.",
  },
  {
    index: "06",
    title: "Mentorship",
    tag: "Guidance",
    accent: "var(--primary)",
    description:
      "Get guidance from senior students, alumni, and industry professionals to accelerate your growth.",
  },
];

export interface InteractiveTrack {
  id: string;
  tabLabel: string;
  title: string;
  badge: string;
  accent: string;
  description: string;
  highlights: string[];
  href: string;
  linkText: string;
}

export const INTERACTIVE_TRACKS: InteractiveTrack[] = [
  {
    id: "hackathons",
    tabLabel: "01. HackVerse",
    title: "HackVerse & Sprints",
    badge: "Flagship Hackathon",
    accent: "var(--brand-red)",
    description:
      "24-hour intensive product-building hackathons where developers collaborate to engineer real-world web apps, AI models, and software prototypes.",
    highlights: [
      "HackVerse flagship 24-hour hackathon",
      "Mentorship from industry engineers",
      "Exciting prize pools, awards & certificates",
    ],
    href: "/events/hackverse",
    linkText: "Explore HackVerse",
  },
  {
    id: "competitive",
    tabLabel: "02. Competitive Coding",
    title: "Competitive Programming Leagues",
    badge: "Algorithmic Tournament",
    accent: "var(--brand-violet)",
    description:
      "Multi-tiered algorithmic challenges, rated CodeChef contests, and speed-solving tournaments designed to sharpen logic, data structures, and algorithmic speed.",
    highlights: [
      "9-Lock Challenges multi-level tournament",
      "Official CodeChef GCEK Chapter rated rounds",
      "Editorial problem walkthroughs & practice",
    ],
    href: "/events",
    linkText: "Explore Contests",
  },
  {
    id: "workshops",
    tabLabel: "03. Tech Workshops",
    title: "Technical Sessions & Labs",
    badge: "Knowledge Series",
    accent: "var(--brand-sky)",
    description:
      "Interactive technical talks, hands-on developer workshops, and expert guest sessions covering modern Web Dev, Cloud & DevOps, Machine Learning, and DSA.",
    highlights: [
      "Hands-on coding labs & live projects",
      "Guest speaker sessions & alumni talks",
      "Interactive Q&A and skill roadmaps",
    ],
    href: "/events/sessions",
    linkText: "Explore Sessions",
  },
  {
    id: "opensource",
    tabLabel: "04. Open Source",
    title: "Open Source & Campus Projects",
    badge: "Engineering Fleet",
    accent: "var(--brand-lime)",
    description:
      "Collaborative software engineering where student developers build and maintain official college web platforms, fest portals (INSPRANO & UDAAN), and community tools.",
    highlights: [
      "Maintain official GCEK digital platforms",
      "Git & GitHub open-source contributions",
      "Full-stack team project development",
    ],
    href: "/developers",
    linkText: "Meet Developers",
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const CLUB_FAQS: FAQItem[] = [
  {
    id: "what-is",
    question: "What is CodeBreakers?",
    answer:
      "CodeBreakers is the official coding club of Government College of Engineering Kalahandi, Bhawanipatna. We are a community of passionate programmers, developers, and tech enthusiasts dedicated to fostering coding culture, organizing workshops, hackathons, and competitive programming events to help students enhance their technical skills.",
  },
  {
    id: "join",
    question: "How can I join CodeBreakers?",
    answer:
      "Any student enrolled at Government College of Engineering Kalahandi can join CodeBreakers. Keep an eye on our social media handles and college notice boards for announcements about recruitment drives and membership registration. We typically hold orientation sessions at the beginning of each academic year.",
  },
  {
    id: "prerequisites",
    question: "Do I need prior coding experience to join?",
    answer:
      "Not at all! CodeBreakers welcomes students of all skill levels — from complete beginners to advanced programmers. We organize beginner-friendly workshops and mentorship programs to help you get started. Our goal is to create an inclusive environment where everyone can learn and grow together.",
  },
  {
    id: "events",
    question: "What kind of events does CodeBreakers organize?",
    answer:
      "We organize a variety of events including coding competitions, hackathons, technical workshops, guest lectures, project showcases, and collaborative coding sessions. We also participate in inter-college competitions and help students prepare for coding interviews and placements.",
  },
  {
    id: "benefits",
    question: "What are the benefits of being a CodeBreakers member?",
    answer:
      "Members get exclusive access to workshops, mentorship from senior students and alumni, networking opportunities with industry professionals, early notifications about competitions and internships, collaborative project opportunities, and a chance to enhance their problem-solving and teamwork skills in a supportive community.",
  },
  {
    id: "projects",
    question: "Can I work on projects through CodeBreakers?",
    answer:
      "Yes! CodeBreakers encourages collaborative project development. We facilitate team formation for hackathons, organize project showcase events, and provide guidance on open-source contributions. Members can propose project ideas, find teammates with complementary skills, and receive mentorship from experienced developers in the club.",
  },
  {
    id: "contact",
    question: "How can I stay updated with CodeBreakers activities?",
    answer:
      "Follow us on our official social media platforms including Instagram, LinkedIn, and Discord. We regularly post updates about upcoming events, workshop schedules, achievement highlights, and important announcements. You can also check our website and join our WhatsApp community for instant notifications.",
  },
  {
    id: "free",
    question: "Is there any membership fee for CodeBreakers?",
    answer:
      "No, CodeBreakers membership is completely free for all students of Government College of Engineering Kalahandi. We believe in making quality technical education and resources accessible to everyone. Some special events or workshops may have nominal participation fees to cover logistics, but regular club activities are always free.",
  },
];
