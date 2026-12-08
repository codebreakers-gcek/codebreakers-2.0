import {
  CodeCHEFImageLinks,
  HackathonImageLinks,
  IdeationImageLinks,
  SessionImageLinks,
  WorkshopImageLinks,
} from "./galleryItems";

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  highlight: string;
  image: string;
}

export interface CoreObjective {
  index: string;
  title: string;
  description: string;
  accent: string;
}

export const CLUB_MILESTONES: MilestoneItem[] = [
  {
    year: "2017",
    title: "Foundation & Initiatives",
    description:
      "Established by CSE students & faculty to cultivate competitive coding and collaborative learning at GCEK.",
    highlight: "Peer coding circles & tech workshops",
    image: WorkshopImageLinks[0],
  },
  {
    year: "2019",
    title: "Formally Named",
    description:
      "Adopted the name CodeBreakers under mentorship of Dr. Ashok Kumar Bhoi (Professor-in-Charge).",
    highlight: "Structured leadership & annual coding leagues",
    image: SessionImageLinks[0],
  },
  {
    year: "2021",
    title: "Digital Fleet & Expansion",
    description:
      "Built official institute platforms, fest portals (INSPRANO & UDAAN), and CodeChef GCEK Chapter.",
    highlight: "Full-stack projects & competitive chapters",
    image: CodeCHEFImageLinks[0],
  },
  {
    year: "2025",
    title: "Official Registered Club",
    description:
      "Achieved official registration as a recognized institutional club at GCE Kalahandi.",
    highlight: "Executive council & alumni mentorship",
    image: IdeationImageLinks[0],
  },
  {
    year: "Present",
    title: "Continuous Innovation",
    description:
      "Empowering 500+ student coders through HackVerse, 9-Lock Challenges, open-source, & placements.",
    highlight: "Hackathons, rated contests, & career growth",
    image: HackathonImageLinks[0],
  },
];

export const CORE_OBJECTIVES: CoreObjective[] = [
  {
    index: "01",
    title: "Technical Skill Building",
    description:
      "Regular coding sessions, workshops, & hands-on practical development to bridge theory and practice.",
    accent: "var(--module-software-accent)",
  },
  {
    index: "02",
    title: "Innovation & Projects",
    description:
      "Transforming academic knowledge into real-world software applications and open-source solutions.",
    accent: "var(--module-security-accent)",
  },
  {
    index: "03",
    title: "Hackathons & Competitions",
    description:
      "Organizing competitive programming events, hackathons, and technical challenges.",
    accent: "var(--module-cp-accent)",
  },
  {
    index: "04",
    title: "Leadership & Career",
    description:
      "Preparing members for internships, professional pursuits, and technical leadership roles.",
    accent: "var(--module-ml-accent)",
  },
];
