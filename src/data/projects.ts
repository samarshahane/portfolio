export type ProjectCategory = "ALL" | "AI & LLM" | "PRODUCT & UX" | "ML & DATA" | "IOT & FULL-STACK";

export interface ProjectSection {
  id: string;
  label: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: {
    title: string;
    language: string;
    content: string;
  };
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  filterGroups: ProjectCategory[];
  year: string;
  status: string;
  recognition?: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  figmaUrl?: string;
  githubUrl?: string;
  heroImage?: string;
  heroImageCaption?: string;
  videoSrc?: string;
  videoPoster?: string;
  secondaryImages?: { src: string; alt: string; caption: string }[];
  coverPattern: "orbit" | "grid" | "signal" | "nodes" | "chart" | "wave" | "bars" | "radar";
  eyebrow: string;
  meta: {
    role: string;
    focus: string;
    status: string;
    year: string;
  };
  overview: {
    problem: string;
    solution: string;
    myRole: string;
    outcome: string;
  };
  sections: ProjectSection[];
}

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    slug: "laep",
    title: "LAEP — Lunar Autonomous Exploration Pipeline",
    shortTitle: "LAEP",
    categoryLabel: "AI Research · Remote Sensing",
    filterGroups: ["AI & LLM", "ML & DATA"],
    year: "2026",
    status: "Avishkar Finalist",
    recognition: "University-Level Finalist & Consolation Prize · Avishkar 2026",
    summary:
      "AI decision-support pipeline combining Chandrayaan-2 remote-sensing data with NASA–IBM's Lunar Foundation Model to locate likely water-ice near the Moon's south pole, evaluate terrain hazards, select landing sites, and plan rover routes.",
    stack: ["AI", "Remote Sensing", "Path Planning", "Python", "Geospatial ML"],
    liveUrl: "https://laep-web-vert.vercel.app",
    heroImage: "/images/project-laep.webp",
    heroImageCaption:
      "LAEP live prototype interface — Chandrayaan-2 DFSAR, OHRC, TMC-2 & IIRS multi-sensor lunar south-pole explorer.",
    secondaryImages: [
      {
        src: "/images/avishkar-team.webp",
        alt: "Samar Shahane (far left) and LAEP team with SIES GST Principal after Avishkar Research Convention 2026",
        caption:
          "Avishkar Research Convention 2026 — University-Level Finalist & Consolation Prize team (Samar far left).",
      },
    ],
    coverPattern: "orbit",
    eyebrow: "Chandrayaan-2 × NASA–IBM LFM",
    meta: {
      role: "AI Research & Systems Lead · Presenter",
      focus: "Remote Sensing, Decision Support & Autonomous Path Planning",
      status: "Live Prototype · Avishkar Univ. Finalist",
      year: "2026",
    },
    overview: {
      problem:
        "Lunar south-pole exploration missions must fuse noisy, multi-modal remote-sensing layers to identify high-probability water-ice regions while avoiding steep crater hazards and communication shadows.",
      solution:
        "Built an end-to-end AI exploration pipeline unifying Chandrayaan-2 data with NASA–IBM's Lunar Foundation Model for prospectivity scoring, hazard assessment, landing-site selection, and terrain-aware rover path planning.",
      myRole:
        "Architected the pipeline narrative, framed decision-support stages for mission reviewers, and delivered the podium presentation and Q&A before 10 interdisciplinary judges at University of Mumbai.",
      outcome:
        "Advanced to the University-Level Podium Presentation and won the Consolation Prize at Avishkar Research Convention against 350+ colleges and 10,000+ students.",
    },
    sections: [
      {
        id: "context",
        label: "Context & Problem",
        heading: "Turning raw orbital data into rover-ready decisions",
        paragraphs: [
          "Finding water-ice near the lunar south pole is not a single prediction problem — it is a coupled optimization problem balancing resource likelihood, slope safety, illumination, and rover traverse energy.",
          "LAEP structures those fragmented analytical steps into one inspectable web pipeline so researchers and reviewers can trace how a candidate landing zone becomes a concrete path.",
        ],
      },
      {
        id: "pipeline",
        label: "Pipeline Design",
        heading: "Five-stage autonomous exploration workflow",
        paragraphs: [
          "By combining Chandrayaan-2 orbital datasets with NASA–IBM's Lunar Foundation Model representations, the pipeline scores terrain continuously from macro-region selection down to local path planning.",
        ],
        bullets: [
          "Ice-prospectivity mapping using fused remote-sensing layers and foundation-model embeddings.",
          "Terrain and hazard assessment scoring slope, craters, and traversability penalties.",
          "Resource estimation summarizing candidate deposits for mission trade-off comparisons.",
          "Landing-site selection prioritizing both scientific yield and operational safety.",
          "Terrain-aware autonomous rover path planning minimizing risk along traverse cost grids.",
        ],
        code: {
          title: "pipeline/traverse-cost.pseudo",
          language: "text",
          content: `score(cell) = w_ice * P_water_ice(cell) - w_haz * hazard(cell)
edge_cost(u, v) = dist(u, v) * (1 + alpha * slope(u, v) + beta * shadow(v))
route = A_star(landing_site, target_deposit, cost=edge_cost)`,
        },
      },
      {
        id: "recognition",
        label: "Recognition & Pitch",
        heading: "Defending the system before 10 domain judges",
        paragraphs: [
          "At Avishkar Research Convention (University of Mumbai, Dec 2026), I presented LAEP live against 350+ colleges and 10,000+ students. Translating geospatial ML, foundation models, and path planning into clear product value for judges from physics, engineering, and management panels earned the University-Level Podium Finalist honor and Consolation Prize.",
        ],
      },
    ],
  },
  {
    index: "02",
    slug: "docverify",
    title: "DocVerify — AI Verification for Construction Documents",
    shortTitle: "DocVerify",
    categoryLabel: "AI Engineering · Product",
    filterGroups: ["AI & LLM", "PRODUCT & UX", "IOT & FULL-STACK"],
    year: "2026",
    status: "Live Production",
    summary:
      "LLM-powered verification platform that extracts POs, invoices, delivery challans, and BOQs via Gemini structured outputs (Zod-validated), links every field to source text, and runs deterministic arithmetic and PO-vs-invoice checks.",
    stack: ["Next.js", "TypeScript", "Gemini API", "Zod", "Vercel"],
    liveUrl: "https://docverify-tan.vercel.app/",
    githubUrl: "https://github.com/samarshahane/DocVerify",
    heroImage: "/images/project-docverify.webp",
    heroImageCaption:
      "DocVerify live UI — PO vs. invoice upload, deterministic reconciliation summary, and line-item match audit.",
    coverPattern: "grid",
    eyebrow: "Source-Grounded LLM Verification",
    meta: {
      role: "Product Engineer & Solo Builder",
      focus: "Structured Extraction, Deterministic Guardrails & Procurement UX",
      status: "Live on Vercel",
      year: "2026",
    },
    overview: {
      problem:
        "Construction procurement teams manually reconcile multi-page POs, invoices, delivery challans, and BOQs — a slow, error-prone bottleneck where blind LLM summaries cannot be trusted with money.",
      solution:
        "Shipped a Next.js + Gemini structured-output pipeline with strict Zod validation that links every extracted line item, rate, and total back to its source text, followed by deterministic code checks for math and PO matching.",
      myRole:
        "Owned end-to-end discovery, schema design, prompt & evaluation tuning, deterministic verification logic, reviewer UI, and Vercel deployment.",
      outcome:
        "Eliminates silent LLM arithmetic errors by separating probabilistic extraction from deterministic financial auditing — turning multi-page reviews into instant discrepancy flags.",
    },
    sections: [
      {
        id: "context",
        label: "Context & Problem",
        heading: "Why pure LLMs fail accounting teams",
        paragraphs: [
          "LLMs excel at reading messy scanned tables and inconsistent vendor layouts, yet they routinely hallucinate arithmetic or omit duplicate lines. In construction billing, a single unchecked rounding or quantity error propagates directly into budget overruns.",
          "DocVerify applies a core AI product principle: let the LLM parse ambiguity, and let deterministic TypeScript code enforce truth.",
        ],
      },
      {
        id: "architecture",
        label: "Architecture & Guardrails",
        heading: "Source grounding + Zod schemas + deterministic math",
        bullets: [
          "Gemini API structured outputs constrained to strict Zod schemas across POs, invoices, challans, and BOQs.",
          "Every extracted line item, rate, and total stores a reference link to its exact source text snippet for rapid human verification.",
          "Deterministic math layer verifies qty × rate, subtotal + GST = total, and flags duplicate entries in plain code.",
          "PO-vs-invoice matcher surfaces quantity mismatches, unit price variance, missing items, and extra unbilled lines.",
        ],
        code: {
          title: "lib/verify-invoice.ts (illustrative logic)",
          language: "ts",
          content: `const expectedLineTotal = round2(item.quantity * item.unitRate);
const mathDrift = Math.abs(expectedLineTotal - item.lineTotal) > 0.01;

const expectedGrand = round2(subtotal + gstTotal);
const totalMismatch = Math.abs(expectedGrand - invoice.grandTotal) > 0.01;`,
        },
      },
      {
        id: "impact",
        label: "Product Takeaway",
        heading: "Designing for reviewer trust, not demo magic",
        paragraphs: [
          "Instead of burying reviewers in opaque chat outputs, the interface surfaces exception-first flags with one-click source evidence. That product decision makes AI adoption realistic in high-stakes, audit-heavy workflows.",
        ],
      },
    ],
  },
  {
    index: "03",
    slug: "smart-sight",
    title: "Smart Sight — AI Navigation for the Visually Impaired",
    shortTitle: "Smart Sight",
    categoryLabel: "Object Detection · AI Assistant",
    filterGroups: ["AI & LLM", "ML & DATA"],
    year: "2026",
    status: "Prototype",
    summary:
      "Smart glasses combining an onboard ML obstacle-detection model on the camera feed with a voice-style AI assistant that answers contextual questions about detected surroundings in real time.",
    stack: ["Object Detection", "Computer Vision", "AI Assistant", "Python", "Hardware"],
    heroImage: "/images/project-smart-sight.webp",
    heroImageCaption:
      "Smart Sight wearable glasses prototype housing the camera, onboard compute, and audio module.",
    coverPattern: "radar",
    eyebrow: "Assistive Computer Vision",
    meta: {
      role: "ML & Product Engineer",
      focus: "Real-Time Detection, Assistive UX & Conversational Audio",
      status: "Working Prototype",
      year: "2026",
    },
    overview: {
      problem:
        "Traditional mobility aids detect immediate physical contact but cannot tell visually impaired users what an obstacle actually is, how environments are laid out, or answer follow-up spatial questions.",
      solution:
        "Paired smart glasses camera capture with a trained object-detection model feeding a voice-style AI assistant that turns live visual detections into concise, actionable spoken answers.",
      myRole:
        "Trained and integrated the obstacle-detection pipeline, designed low-latency audio feedback phrasing, and linked detection context to the conversational assistant.",
      outcome:
        "Demonstrated eyes-free, context-aware environment guidance focused on clarity and minimal cognitive load rather than noisy alert spam.",
    },
    sections: [
      {
        id: "context",
        label: "Context & Problem",
        heading: "Designing an AI interface with zero screen",
        paragraphs: [
          "When a user cannot look at a bounding-box UI, product design reduces to timing, brevity, and relevance. Flooding someone with raw frame-by-frame labels is worse than silence.",
          "Smart Sight combines passive hazard alerting with on-demand conversational Q&A so the wearer stays oriented without cognitive overload.",
        ],
      },
      {
        id: "architecture",
        label: "Detection & Assistant",
        heading: "Two-loop assistive architecture",
        bullets: [
          "Camera feed runs through an ML obstacle-detection model to identify ahead-of-path hazards in real time.",
          "Detected class labels and confidence states update a lightweight scene context buffer.",
          "A voice-style AI assistant answers user questions grounded directly in the latest detected objects.",
        ],
      },
    ],
  },
  {
    index: "04",
    slug: "rto-smart-helmet",
    title: "RTO Smart Helmet (E-SURAKSHA) — IoT Safety Platform",
    shortTitle: "E-SURAKSHA",
    categoryLabel: "IoT · Computer Vision · Real-Time",
    filterGroups: ["IOT & FULL-STACK", "AI & LLM"],
    year: "2026",
    status: "Shipped UI & Hardware",
    summary:
      "E-SURAKSHA (by Neuron Misfits): two-role Admin and Officer platform for RTO police streaming live hardware telemetry — MPU-6050 crash alerts with Mappls GPS, Bluetooth ignition-lock prototype, officer activity status, and ESP32-CAM footage with OCR number-plate extraction.",
    stack: ["ESP32", "Arduino", "Firebase", "Mappls GPS", "MPU-6050", "OCR"],
    githubUrl: "https://github.com/samarshahane/Helmet_NewUI/tree/master",
    heroImage: "/images/project-rto-helmet.webp",
    heroImageCaption:
      "E-SURAKSHA — Smart Helmet Initiative for Life Defense (camera & sensor telemetry prototype).",
    coverPattern: "signal",
    eyebrow: "Role-Based Hardware × Cloud",
    meta: {
      role: "Hardware, Dashboard & UX Developer",
      focus: "Real-Time Telemetry, Safety Alerts & Two-Role RBAC UI",
      status: "Open Source (master branch)",
      year: "2026",
    },
    overview: {
      problem:
        "Field enforcement and rider safety lack unified live visibility linking helmet telemetry, ignition compliance, crash location, and visual evidence in real time.",
      solution:
        "Built an ESP32/Arduino smart helmet synced to a Firebase-backed web dashboard featuring Admin and Officer roles, Mappls live tracking, MPU-6050 crash-triggered GPS alerts, Bluetooth ignition lock, and OCR plate extraction.",
      myRole:
        "Engineered sensor telemetry integration, designed the two-role Admin/Officer interface, and shipped real-time camera + alert workflows.",
      outcome:
        "Unified hardware interlocks, crash response, and plate OCR into one cohesive operational dashboard engineered for clear police usability.",
    },
    sections: [
      {
        id: "context",
        label: "Context & Roles",
        heading: "One hardware platform, two operational views",
        paragraphs: [
          "The web interface explicitly separates Admin oversight and Officer field workflows — surfacing bike ignition activation, live Mappls location, officer activity status, crash alerts, and recorded footage cleanly with low visual fatigue.",
        ],
      },
      {
        id: "capabilities",
        label: "Hardware & Software",
        heading: "End-to-end safety and enforcement stack",
        bullets: [
          "MPU-6050 crash detection triggering instant GPS-tagged emergency alerts in Firebase.",
          "Bluetooth ignition-lock prototype coupling bike start state with helmet readiness.",
          "Mappls live geolocation tracking for active officer monitoring.",
          "Live ESP32-CAM feed paired with OCR number-plate text extraction.",
        ],
      },
    ],
  },
  {
    index: "05",
    slug: "krishisetu",
    title: "KrishiSetu — Smart Agriculture Platform",
    shortTitle: "KrishiSetu",
    categoryLabel: "Full-Stack · Product Design",
    filterGroups: ["PRODUCT & UX", "IOT & FULL-STACK"],
    year: "2026",
    status: "Live Production",
    summary:
      "Full-stack MERN marketplace uniting weather updates, government schemes, crop resources, and direct farmer–buyer trade — powered by Twilio SMS, WhatsApp, and Voice for zero-install communication.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Twilio"],
    liveUrl: "https://krishisetu-4b5y.onrender.com/",
    githubUrl: "https://github.com/samarshahane/KRISHISETU",
    heroImage: "/images/project-krishisetu.webp",
    heroImageCaption:
      "KrishiSetu live landing interface & PM-Kisan / welfare assistant preview.",
    coverPattern: "nodes",
    eyebrow: "Zero-Install Rural UX",
    meta: {
      role: "Full-Stack & Product Engineer",
      focus: "Marketplace Flows, Accessibility & Omnichannel Twilio",
      status: "Live on Render",
      year: "2026",
    },
    overview: {
      problem:
        "Smallholder farmers bounce between fragmented portals for weather, schemes, and buyers — and many will not install heavy smartphone apps just to close a trade.",
      solution:
        "Built KrishiSetu, a single MERN platform consolidating crop resources, schemes, weather, and marketplace listings with Twilio SMS, WhatsApp, and Voice buyer–seller communication requiring zero app install.",
      myRole:
        "Defined the friction-free communication strategy, built REST APIs and React marketplace views, and integrated Twilio SMS, WhatsApp, and Voice workflows.",
      outcome:
        "Deployed live on Render, turning multi-app fragmentation into one accessible journey designed for low-bandwidth, real-world adoption.",
    },
    sections: [
      {
        id: "context",
        label: "User Friction",
        heading: "Meeting users where they already are",
        paragraphs: [
          "The sharpest product decision in KrishiSetu was recognizing that a sleek React app still fails if the end user resists installing another app. Routing buyer–seller communication over Twilio SMS, WhatsApp, and Voice removes onboarding friction entirely.",
        ],
      },
      {
        id: "build",
        label: "Architecture",
        heading: "Unified MERN stack + omnichannel messaging",
        bullets: [
          "Direct farmer-to-buyer marketplace reducing unnecessary middleman friction.",
          "Consolidated localized weather, government schemes, and crop resources in one flow.",
          "Twilio SMS, WhatsApp, and Voice triggers for instant zero-install reach.",
        ],
      },
    ],
  },
  {
    index: "06",
    slug: "sies-alumni-portal",
    title: "SIES GST Alumni Portal — UI/UX & Admin CMS",
    shortTitle: "Alumni Portal",
    categoryLabel: "Product Management · UI/UX",
    filterGroups: ["PRODUCT & UX"],
    year: "2026",
    status: "Selected for Deployment",
    recognition: "Selected for official institutional deployment at SIES GST",
    summary:
      "End-to-end UI/UX and no-code Admin CMS designed in Figma — featuring event booking, alumni directory, Reconnect reunion hub, and non-technical publishing safeguards. Selected for institutional deployment.",
    stack: ["Figma", "User Flows", "Wireframing", "Admin CMS", "Product Design"],
    figmaUrl:
      "https://www.figma.com/design/sMDb3ecAQCSG6zoPRxLcGm/%22SIES-GST-Alumni-Portal---UI-UX---Admin-CMS%22SIES-GST-Alumni-Portal---UI-UX---Admin-CMS?node-id=0-1&p=f",
    heroImage: "/images/project-alumni-portal.webp",
    heroImageCaption:
      "Original Figma design canvas — Reconnect hub, Admin CMS slideshow add/edit/preview flows, and public landing page.",
    coverPattern: "wave",
    eyebrow: "Institutional Product Design",
    meta: {
      role: "Product & UI/UX Designer",
      focus: "Information Architecture, No-Code CMS & Edge-Case Safeguards",
      status: "Selected for College Deployment",
      year: "2026",
    },
    overview: {
      problem:
        "Institutional portals often stall after launch because non-technical staff cannot safely update banners, events, or alumni stories without calling a developer.",
      solution:
        "Designed a dual-sided Figma system: a cohesive public alumni portal (events, directory, Reconnect reunion hub) paired with a no-code Admin CMS equipped with preview states and save confirmations.",
      myRole:
        "Mapped end-to-end user flows, edge-case admin states, wireframes, and high-fidelity screens for institutional review.",
      outcome:
        "Selected for actual institutional deployment at SIES Graduate School of Technology.",
    },
    sections: [
      {
        id: "flows",
        label: "Dual-Sided Flows",
        heading: "Designing for both alumni and non-technical admins",
        bullets: [
          "Public portal covering event booking calendar, alumni directory, and Reconnect reunion hub.",
          "No-code Admin CMS allowing staff to publish updates independently.",
          "Edge-case safeguards: live slideshow preview states, structured add/edit flows, and save-confirmation modals.",
        ],
      },
    ],
  },
  {
    index: "07",
    slug: "customer-intelligence",
    title: "Automated Customer Intelligence & Business Growth Platform",
    shortTitle: "Customer Intel",
    categoryLabel: "Data Science · ML · BI",
    filterGroups: ["ML & DATA", "PRODUCT & UX"],
    year: "2026",
    status: "Shipped System",
    summary:
      "Multi-company analytics platform standardizing heterogeneous transactional datasets via configurable schema mapping, then applying ML for segmentation, churn prediction, CLV estimation, and revenue forecasting.",
    stack: ["Python", "scikit-learn", "Predictive Modeling", "BI Dashboards", "SQL"],
    heroImage: "/images/project-customer-intel.webp",
    heroImageCaption:
      "Editorial preview of the Customer Intelligence & Business Growth KPI dashboard.",
    coverPattern: "chart",
    eyebrow: "Multi-Company ML & KPI Engine",
    meta: {
      role: "Data Science & Product Builder",
      focus: "Schema Standardization, Churn/CLV ML & Executive KPIs",
      status: "Completed Platform",
      year: "2026",
    },
    overview: {
      problem:
        "SMBs and multi-company operators sit on messy, inconsistently formatted sales CSVs — spending hours wrangling spreadsheets before they ever see who is churning or where revenue is growing.",
      solution:
        "Built a configurable schema-mapping and validation pipeline that standardizes heterogeneous transaction tables automatically, feeding ML models for segmentation, churn prediction, CLV, and revenue forecasting.",
      myRole:
        "Designed the schema mapping contract, preprocessing validation, scikit-learn predictive models, and BI-ready KPI outputs.",
      outcome:
        "Converts raw multi-company sales logs directly into retention-risk signals and growth recommendations business owners can act on.",
    },
    sections: [
      {
        id: "modeling",
        label: "Schema & ML Pipeline",
        heading: "From messy vendor schemas to executive KPIs",
        bullets: [
          "Configurable schema mapping and validation handling inconsistent column names and missing fields.",
          "Customer segmentation isolating high-value cohorts and at-risk accounts.",
          "Churn prediction, Customer Lifetime Value (CLV) estimation, and revenue forecasting via scikit-learn.",
        ],
      },
    ],
  },
  {
    index: "08",
    slug: "nlp-illegal-dumping",
    title: "NLP Illegal Dumping System",
    shortTitle: "Illegal Dumping",
    categoryLabel: "NLP · Civic AI",
    filterGroups: ["AI & LLM", "ML & DATA"],
    year: "2026",
    status: "Live Production",
    summary:
      "NLP-based civic reporting system that detects, classifies, and structures illegal-dumping complaints from free-form text — deployed live on Streamlit to demonstrate practical public-sector language AI.",
    stack: ["Python", "NLP", "Streamlit", "Text Classification"],
    liveUrl: "https://illegaldumpingsystem.streamlit.app",
    githubUrl: "https://github.com/samarshahane/NLP_IllegalDumpingSystem",
    heroImage: "/images/dumpwatch-landing.webp",
    heroImageCaption:
      "DumpWatch Municipal Intelligence — real production landing interface for illegal-dumping detection & triage.",
    secondaryImages: [
      {
        src: "/images/dumpwatch-complaint.webp",
        alt: "DumpWatch citizen waste-dumping complaint registration and computer-vision verification screen",
        caption:
          "Live complaint workflow with source feed, severity slider, photo evidence, and 99%-confidence vision verification.",
      },
    ],
    coverPattern: "bars",
    eyebrow: "Applied Civic NLP",
    meta: {
      role: "ML & NLP Developer",
      focus: "Text Detection, Civic Triage & Interactive Deployment",
      status: "Live on Streamlit",
      year: "2026",
    },
    overview: {
      problem:
        "Municipal teams receive unstructured, noisy complaint descriptions where urgent illegal-dumping reports get buried under irrelevant or uncategorized tickets.",
      solution:
        "Built and deployed an NLP classification pipeline that parses free-text civic complaints into structured illegal-dumping detections inside a clean Streamlit app.",
      myRole:
        "Engineered text preprocessing, modeling workflow, evaluation checks, and public Streamlit deployment.",
      outcome:
        "Live, accessible civic-tech prototype turning messy citizen text into triage-ready signals.",
    },
    sections: [
      {
        id: "build",
        label: "Approach & Deployment",
        heading: "Practical NLP applied to a real urban problem",
        bullets: [
          "Free-text preprocessing and classification detecting illegal-dumping reports reliably.",
          "Interactive live Streamlit frontend enabling quick testing by reviewers and municipal stakeholders.",
        ],
      },
    ],
  },
];

export const MORE_EXPERIMENTS = [
  {
    title: "OCR Text Extraction",
    category: "Computer Vision · Python",
    description:
      "Deployed web utility for extracting clean machine-readable text from uploaded document images.",
    image: "/images/project-ocr.webp",
    liveUrl: "https://ocrtextextraction.vercel.app",
    githubUrl: "https://github.com/samarshahane/ocrtextextraction",
  },
];
