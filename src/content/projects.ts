export type ProjectStatus =
  | "live"
  | "in-development"
  | "open-source"
  | "shipped"
  | "built"
  | "internship"
  | "prototype";

export interface Project {
  slug: string;
  index: string;
  name: string;
  /** Showcase title: plain first line, serif italic second line. */
  titleLines: [string, string];
  tagline: string;
  category: string;
  year: string;
  status: ProjectStatus;
  flagship?: boolean;
  summary: string;
  tech: string[];
  features: string[];
  image: string;
  imageAlt: string;
  repo?: string;
  /** Public marketing site. */
  demo?: string;
}

export const projects: Project[] = [
  {
    slug: "irctc-feedback-dashboard",
    index: "01",
    name: "IRCTC Feedback Dashboard",
    titleLines: ["IRCTC", "Feedback"],
    tagline: "Customer Feedback Analytics Dashboard",
    category: "Data dashboard",
    year: "2026",
    status: "internship",
    flagship: true,
    summary:
      "An analytics dashboard for Indian Railway Catering and Tourism Corporation, built during my internship at Datawise. It turns 18,000+ survey responses across catering units into charts and tables that filter instantly in the browser.",
    tech: ["React.js", "JavaScript", "Recharts", "SheetJS"],
    features: [
      "Real-time filtering across eight parameters",
      "Line, stacked-bar and service-time charts",
      "Section-wise data tables",
      "Separate access for corporate and zone users",
      "Multi-sheet Excel exports",
    ],
    image: "/projects/irctc-dashboard.svg",
    imageAlt: "Illustration of a survey dashboard with filters, a line chart and stacked bars",
  },
  {
    slug: "mahaathithi",
    index: "02",
    name: "MahaAthithi",
    titleLines: ["Maha", "Athithi"],
    tagline: "Tourism Stakeholder Verification Platform",
    category: "Full-stack platform",
    year: "2026",
    status: "built",
    summary:
      "A full-stack platform to manage and verify tourism stakeholders across Maharashtra. I worked on the backend APIs, the database integration and the storage of stakeholder photographs.",
    tech: ["PostgreSQL", "Supabase", "REST APIs", "AWS S3"],
    features: [
      "Stakeholder records and verification data",
      "Photo and media storage on AWS S3",
      "Record update workflows",
      "REST APIs",
    ],
    image: "/projects/mahaathithi.svg",
    imageAlt: "Illustration of a stakeholder record with photographs and verification steps",
  },
  {
    slug: "fasalraksha",
    index: "03",
    name: "FasalRaksha",
    titleLines: ["Fasal", "Raksha"],
    tagline: "AI-Powered Crop Insurance Platform",
    category: "Hackathon",
    year: "2026",
    status: "prototype",
    summary:
      "A crop insurance prototype for the TNWISE Hackathon 2026, aligned with India's PMFBY scheme. Its frontend demo shows how a farmer could submit a digital claim and how AI could help assess the damage.",
    tech: ["Frontend prototype", "EfficientNet (proposed)", "Cloud architecture (concept)"],
    features: [
      "Digital claim submission for farmers",
      "AI-based damage analysis concept",
      "Fraud-prevention checks",
      "Interactive user journeys",
    ],
    image: "/projects/fasalraksha.svg",
    imageAlt: "Illustration of a crop damage claim on a phone beside three fraud checks",
  },
  {
    slug: "survey-response-predictor",
    index: "04",
    name: "Survey Response Predictor",
    titleLines: ["Survey", "Predictor"],
    tagline: "Passenger Satisfaction Prediction for Railway Catering",
    category: "Machine learning",
    year: "2026",
    status: "internship",
    summary:
      "A Python pipeline, built during my internship at Datawise, that predicts how railway catering passengers would rate their experience from a few demographic details.",
    tech: ["Python", "Naive Bayes", "scikit-learn", "pandas"],
    features: [
      "CategoricalNB prediction model",
      "Flexible Excel ingestion",
      "Data augmentation to balance samples",
      "Automated Excel output",
    ],
    image: "/projects/survey-predictor.svg",
    imageAlt: "Illustration of four passenger inputs feeding a model that outputs six survey sections",
  },
  {
    slug: "email-automation",
    index: "05",
    name: "Email Automation",
    titleLines: ["Email", "Automation"],
    tagline: "Scheduled and Event-Based Emails with UiPath",
    category: "Workflow automation",
    year: "2026",
    status: "internship",
    summary:
      "A UiPath automation, built during my internship at Datawise, that sends scheduled and event-based emails so routine messages no longer have to be written by hand.",
    tech: ["UiPath", "Email templates", "Excel"],
    features: [
      "Scheduled emails",
      "Event-based emails",
      "Dynamic templates",
      "Data-driven triggers",
    ],
    image: "/projects/email-automation.svg",
    imageAlt: "Illustration of a workflow from trigger to template to sent email",
  },
];

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-development": "In development",
  "open-source": "Open source",
  shipped: "Shipped",
  built: "Built",
  internship: "Internship project",
  prototype: "Prototype",
};
