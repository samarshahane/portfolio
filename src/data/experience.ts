export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  years: string[];
  type: "Internship" | "Leadership" | "Teaching" | "Community";
  summary: string;
  highlights: string[];
  stack: string[];
  link?: { label: string; href: string };
  gallery?: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const EXPERIENCE_YEARS = ["2026", "2025", "2024"];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "iot-intern",
    role: "IoT Intern",
    company: "Hardware–Cloud Vehicle Telemetry",
    location: "Mumbai, India",
    period: "Feb 2026 – Mar 2026",
    years: ["2026"],
    type: "Internship",
    summary:
      "Delivered an end-to-end hardware-to-cloud vehicle telemetry product streaming real-time GPS location, speed, temperature, and humidity to a live dashboard over a 4G LTE GSM network.",
    highlights: [
      "Built the sensor acquisition and cloud streaming pipeline in Python on Raspberry Pi 4B.",
      "Integrated NEO-M8N GPS, DHT22 environmental sensor, and A7670C 4G LTE GSM module for field connectivity.",
      "Streamed live telemetry packets to Firebase and verified end-to-end dashboard observability.",
    ],
    stack: ["Raspberry Pi 4B", "Python", "Firebase", "A7670C 4G LTE", "NEO-M8N GPS", "DHT22"],
    link: {
      label: "View IOT_Tracker Repo",
      href: "https://github.com/samarshahane/IOT_Tracker",
    },
  },
  {
    id: "web-dev-intern",
    role: "Web Development Intern",
    company: "SIES Graduate School of Technology",
    location: "Nerul, Mumbai",
    period: "Jul 2025 – Dec 2025",
    years: ["2025"],
    type: "Internship",
    summary:
      "Designed and shipped front-end UI components for the institutional web platform, collaborating closely with backend developers on API integration and cross-browser polish.",
    highlights: [
      "Translated Figma wireframes and design specs into clean HTML, CSS, and JavaScript components.",
      "Integrated live backend REST APIs with engineering peers for seamless data rendering.",
      "Verified responsive layout fidelity and cross-browser compatibility across institutional devices.",
    ],
    stack: ["Figma", "HTML", "CSS", "JavaScript", "REST APIs", "Responsive Design"],
  },
  {
    id: "team-arena",
    role: "Competitive Programming Problem Setter Lead",
    company: "Team Arena",
    location: "SIES GST · Mumbai",
    period: "Jul 2024 – Jun 2026",
    years: ["2024", "2025", "2026"],
    type: "Leadership",
    summary:
      "Two-year leadership term translating complex algorithmic ideas into unambiguous contest specifications, calibrated difficulty ladders, and edge-case test suites.",
    highlights: [
      "Authored DSA problems with tight constraints, logical consistency, and edge-case acceptance criteria.",
      "Coordinated peer reviews to eliminate ambiguous wording and validate correctness before live contests.",
      "Calibrated difficulty progression across rounds so participants experienced fair problem ramps.",
    ],
    stack: ["C/C++", "DSA", "Problem Setting", "Acceptance Criteria", "Edge-Case Testing", "Peer Review"],
  },
  {
    id: "math-physics-tutor",
    role: "Mathematics & Physics Tutor",
    company: "Self-Employed · Freelance",
    location: "Mumbai, India",
    period: "Nov 2024 – Present",
    years: ["2024", "2025", "2026"],
    type: "Teaching",
    summary:
      "One-on-one freelance teaching rooted in deep academic-level mastery of mathematics and physics — breaking abstract concepts down through personalized, everyday analogies.",
    highlights: [
      "Diagnoses exactly where a student is stuck before explaining — mirroring user discovery and product empathy.",
      "Applies structured, first-principles problem breakdown across algebra, calculus, probability, and physics.",
      "Strengthens the rare combination of quantitative rigor and calm, persuasive technical communication.",
    ],
    stack: ["Academic Mathematics", "Physics", "First-Principles Breakdown", "1-on-1 Coaching", "User Empathy"],
  },
  {
    id: "nss-speaker",
    role: "NSS Volunteer & Public Speaker",
    company: "National Service Scheme · SIES GST",
    location: "Nerul, Mumbai",
    period: "Jul 2024 – May 2025",
    years: ["2024", "2025"],
    type: "Community",
    summary:
      "Represented the NSS unit on stage as a public speaker at flagship campus events while driving community outreach, publicity campaigns, and fundraising coordination.",
    highlights: [
      "Delivered live stage addresses (including the SIES GST Independence Day celebration) to large mixed audiences.",
      "Supported publicity, community outreach drives, and fundraising operations across cross-functional teams.",
      "Built confident stakeholder communication, networking, and storytelling under live room pressure.",
    ],
    stack: ["Public Speaking", "Storytelling", "Community Outreach", "Publicity", "Fundraising"],
    gallery: [
      {
        src: "/images/nss-speaker-primary.webp",
        alt: "Samar Shahane delivering the Independence Day stage address at SIES Graduate School of Technology",
        caption: "Independence Day address — SIES Graduate School of Technology stage.",
      },
      {
        src: "/images/nss-speaker-stage.webp",
        alt: "Samar Shahane speaking expressively on stage during the NSS Independence Day program",
        caption: "Live audience engagement & storytelling during NSS campus programming.",
      },
    ],
  },
];
