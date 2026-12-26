export interface SkillDiscipline {
  index: string;
  tag: string;
  title: string;
  summary: string;
  inPractice: string[];
  tools: string[];
}

export const SKILLS: SkillDiscipline[] = [
  {
    index: "01",
    tag: "PM",
    title: "Product Management",
    summary:
      "Framing the user and their friction before picking a tech stack — writing unambiguous specs, designing zero-friction flows, and validating impact with metrics.",
    inPractice: [
      "Product discovery driven by real bottlenecks (construction reconciliation, rural app resistance, non-technical CMS editing).",
      "Translating messy business rules and algorithms into crisp acceptance criteria and edge-case safeguards.",
      "Structuring winning product pitches and executive narratives (Cognition 1st Prize · Avishkar Univ. Finalist).",
      "Connecting analytics directly to retention, churn, CLV, and revenue growth KPIs.",
    ],
    tools: [
      "Product Discovery",
      "Figma & User Flows",
      "Wireframing",
      "Admin CMS Design",
      "Acceptance Criteria",
      "Churn & CLV Framing",
      "BI Dashboards",
      "Pitch Storytelling",
    ],
  },
  {
    index: "02",
    tag: "AI",
    title: "AI Engineering & LLMs",
    summary:
      "Shipping reliable, API-backed LLM products that pair structured generation with source grounding and deterministic verification guardrails.",
    inPractice: [
      "Structured extraction pipelines with Gemini API outputs validated strictly through Zod schemas.",
      "Source-grounded review experiences linking every extracted field back to its originating document span.",
      "Hybrid AI + plain-code validation eliminating silent arithmetic hallucinations in financial workflows.",
      "Rapid prototyping and evaluation workflows across modern AI coding assistants.",
    ],
    tools: [
      "Gemini API",
      "Structured Outputs",
      "Prompt Engineering",
      "LLM Evaluation",
      "Source Grounding",
      "Deterministic Guardrails",
      "Claude Code & Cursor",
      "Codex & Antigravity",
    ],
  },
  {
    index: "03",
    tag: "ML",
    title: "Machine Learning & Data Science",
    summary:
      "Grounded in deep academic-level mathematics — building interpretable models across tabular forecasting, NLP, object detection, and remote sensing.",
    inPractice: [
      "Multi-company transactional schema standardization, cleaning, and feature validation.",
      "Predictive modeling for customer segmentation, churn risk, CLV estimation, and revenue forecasting.",
      "Applied NLP text detection for civic reporting and real-time object detection for assistive smart glasses.",
      "Remote-sensing and foundation-model reasoning for lunar water-ice prospectivity (LAEP).",
    ],
    tools: [
      "Academic Mathematics",
      "Python",
      "scikit-learn",
      "Predictive Modeling",
      "NLP",
      "Deep Learning",
      "Object Detection",
      "Remote Sensing",
      "SQL (PostgreSQL)",
      "Statistics & Probability",
    ],
  },
  {
    index: "04",
    tag: "SYS",
    title: "Full-Stack & IoT Systems",
    summary:
      "Taking ideas from microcontroller pins or REST endpoints all the way to responsive, deployed web products users can touch immediately.",
    inPractice: [
      "Shipping full-stack Next.js and MERN web platforms deployed on Vercel, Render, and Streamlit.",
      "Omnichannel Twilio integration (SMS, WhatsApp, Voice) for zero-install user communication.",
      "Hardware-to-cloud telemetry over 4G GSM with Raspberry Pi 4B, ESP32, Arduino Nano, GPS, and IMU sensors.",
      "Disciplined algorithmic problem solving and edge-case testing from 2 years leading Team Arena.",
    ],
    tools: [
      "Next.js & React",
      "Node.js & Express.js",
      "FastAPI & REST APIs",
      "TypeScript & JavaScript",
      "C / C++",
      "Zod & MongoDB",
      "Firebase Firestore",
      "Twilio (SMS/WA/Voice)",
      "Vercel · Render · Streamlit",
      "Git/GitHub & Linux",
      "Raspberry Pi 4B",
      "ESP32 · Arduino · GPS · MPU-6050",
    ],
  },
];
