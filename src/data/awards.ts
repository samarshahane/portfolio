export interface AwardItem {
  index: string;
  year: string;
  date: string;
  title: string;
  subtitle: string;
  organization: string;
  description: string;
  stats?: { value: string; label: string }[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  linkLabel?: string;
  linkHref?: string;
  external?: boolean;
}

export const AWARDS: AwardItem[] = [
  {
    index: "01",
    year: "2026",
    date: "DEC 2026",
    title: "Avishkar Research Convention",
    subtitle: "University-Level Podium Finalist & Consolation Prize Winner",
    organization: "University of Mumbai",
    description:
      "Represented SIES GST with LAEP (Lunar Autonomous Exploration Pipeline). Advanced to the University-Level Podium Presentation, defended the full technical and product idea before a panel of 10 judges across different domains, and handled live Q&A.",
    stats: [
      { value: "350+", label: "Colleges" },
      { value: "10,000+", label: "Students" },
      { value: "10", label: "Panel Judges" },
      { value: "LAEP", label: "Presented Work" },
    ],
    image: "/images/avishkar-team.webp",
    imageAlt:
      "Samar Shahane (far left) and teammates holding the Avishkar Research Convention certificate alongside the SIES GST Principal",
    imageCaption:
      "Samar (far left) with the LAEP team and Principal at SIES GST after Avishkar Research Convention 2026.",
    linkLabel: "View LAEP Case Study",
    linkHref: "/projects/laep",
  },
  {
    index: "02",
    year: "2026",
    date: "OCT 2026",
    title: "Cognition Project Presentation",
    subtitle: "1st Prize Winner",
    organization: "SIES Graduate School of Technology",
    description:
      "Led the winning project pitch by defining presentation structure, sequencing key technical evidence, and shaping the narrative to communicate real-world product value clearly to mixed technical and non-technical audiences.",
    stats: [
      { value: "1ST", label: "Place Finish" },
      { value: "PITCH", label: "Narrative Lead" },
    ],
  },
  {
    index: "03",
    year: "2026",
    date: "2026",
    title: "SIES GST Alumni Portal",
    subtitle: "Selected for Official Institutional Deployment",
    organization: "SIES Graduate School of Technology",
    description:
      "End-to-end UI/UX and no-code Admin CMS designed in Figma — built with live preview states and save confirmations for non-technical college staff — selected for the institute's actual rollout.",
    linkLabel: "Open Figma File",
    linkHref:
      "https://www.figma.com/design/sMDb3ecAQCSG6zoPRxLcGm/%22SIES-GST-Alumni-Portal---UI-UX---Admin-CMS%22SIES-GST-Alumni-Portal---UI-UX---Admin-CMS?node-id=0-1&p=f",
    external: true,
  },
];
