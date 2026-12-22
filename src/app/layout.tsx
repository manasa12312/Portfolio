import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

import "./globals.css";

import { site } from "@/content/site";
import { SiteNav } from "@/components/layout/site-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Toaster } from "@/components/ui/sonner";
import { LenisProvider } from "@/components/providers/lenis-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: "italic",
});

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.statement,
  keywords: [
    site.name,
    "Full-Stack Developer",
    "React developer",
    "JavaScript",
    "Spring Boot",
    "PostgreSQL",
    "Supabase",
    "Python",
    "Workflow automation",
    "Portfolio",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.statement,
    locale: "en_IN",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.statement,
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.statement,
  url: site.url,
  email: site.email,
  sameAs: [site.links.github, site.links.linkedin],
  knowsAbout: [
    "Full-stack development",
    "React",
    "JavaScript",
    "Spring Boot",
    "PostgreSQL",
    "REST APIs",
    "Workflow automation",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sri Manakula Vinayagar Engineering College",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="flex min-h-svh flex-col bg-background text-foreground antialiased">
        <LenisProvider>
          <script
            type="application/ld+json"
            // Structured data is a static, trusted object defined above.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          />

          <ScrollProgress />

          <a
            href="#work"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
          >
            Skip to content
          </a>

          <SiteNav />

          <main className="relative z-10 flex-1 bg-background">{children}</main>

          <SiteFooter />

          <Toaster position="bottom-right" />
        </LenisProvider>
      </body>
    </html>
  );
}
