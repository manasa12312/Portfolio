/**
 * Single source of truth for identity, links and section copy.
 * Update values here rather than inside components.
 */

export const site = {
  name: "Manasa Janakiraman",
  shortName: "Manasa",
  initials: "MJ",
  role: "Full-Stack Developer",
  statement:
    "Building scalable, user-friendly web applications and automating the workflows behind them.",
  heroLead:
    "I'm a technical intern at Datawise, building web applications, data dashboards and automations across the frontend, backend and database.",
  focus: [
    "Web Applications",
    "Data Dashboards",
    "REST APIs",
    "Databases",
    "Workflow Automation",
    "Machine Learning",
  ],
  location: "Puducherry, India",
  // Deployed origin — used for metadata, OG tags and sitemap.
  // TODO: replace with the real domain before deploying.
  url: "https://manasa-janakiraman.example",
  email: "manasaj363@gmail.com",
  phone: "+91 87786 84116",
  phoneHref: "tel:+918778684116",
  // Opens a chat with this message already typed; the visitor just presses send.
  whatsappHref: `https://wa.me/918778684116?text=${encodeURIComponent(
    "Hi Manasa, I saw your portfolio and would like to talk. Are you free to chat?",
  )}`,
  resume: "/Manasa-Janakiraman-Resume.pdf",
  links: {
    github: "https://github.com/manasa12312",
    linkedin: "https://www.linkedin.com/in/manasa-j-653b03257/",
    email: "mailto:manasaj363@gmail.com",
  },
} as const;

export const nav = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
