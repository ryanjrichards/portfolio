import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";
import DatadogRum from "./components/DatadogRum";
import WebMcpTools from "./components/WebMcpTools";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ryanjrichards.io"),
  title: {
    default: "Ryan J. Richards | Enterprise Account Executive at CoreStory",
    template: "%s | Ryan J. Richards",
  },
  description:
    "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio, helping engineering leaders turn codebase complexity into continuous developer context.",
  keywords: [
    "Ryan J. Richards",
    "Ryan Richards",
    "Enterprise Account Executive",
    "CoreStory",
    "Code Intelligence",
    "AI Coding Agents",
    "Model Context Protocol",
    "MCP",
    "Enterprise Sales",
    "Datadog",
    "Cleveland Ohio",
    "Sales Engineering",
    "MEDDIC",
  ],
  authors: [{ name: "Ryan J. Richards", url: "https://ryanjrichards.io" }],
  creator: "Ryan J. Richards",
  publisher: "Ryan J. Richards",
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/llms.txt",
      "application/rss+xml": "/feed.xml",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Ryan J. Richards | Enterprise Account Executive at CoreStory",
    description:
      "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio, helping engineering leaders turn codebase complexity into continuous developer context.",
    type: "profile",
    firstName: "Ryan",
    lastName: "Richards",
    username: "ryanjrichards",
    siteName: "Ryan J. Richards",
    url: "/",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Ryan J. Richards | Enterprise Account Executive at CoreStory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryan J. Richards | Enterprise Account Executive at CoreStory",
    description:
      "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio, helping engineering leaders turn codebase complexity into continuous developer context.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://ryanjrichards.io/#website",
      name: "Ryan J. Richards",
      url: "https://ryanjrichards.io",
      description:
        "Personal site of Ryan J. Richards, Enterprise Account Executive at CoreStory.",
      publisher: { "@id": "https://ryanjrichards.io/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://ryanjrichards.io/#person",
      name: "Ryan J. Richards",
      alternateName: "Ryan Richards",
      givenName: "Ryan",
      familyName: "Richards",
      jobTitle: "Enterprise Account Executive",
      description:
        "Enterprise Account Executive at CoreStory partnering with CTOs and VPs of Engineering to turn enterprise codebase complexity into continuous developer and AI agent context. Former Senior Enterprise Sales Engineer at Datadog (2025 SE Overachiever of the Year).",
      worksFor: {
        "@type": "Organization",
        name: "CoreStory",
        url: "https://corestory.ai",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Pittsburgh",
        url: "https://www.pitt.edu/",
      },
      email: "mailto:ryan@ryanjrichards.io",
      url: "https://ryanjrichards.io",
      image: "https://ryanjrichards.io/profile.jpg",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Greater Cleveland",
        addressRegion: "Ohio",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.linkedin.com/in/ryanjrichards/",
        "https://github.com/ryanjrichards",
        "https://www.credly.com/users/ryanjrichards",
        "https://huggingface.co/ryanjrich",
      ],
      knowsLanguage: ["English", "Mandarin Chinese"],
      knowsAbout: [
        "Code Intelligence",
        "AI Coding Agents",
        "Model Context Protocol (MCP)",
        "Enterprise Software Sales",
        "Observability",
        "Datadog",
        "Google Cloud",
        "Amazon Web Services (AWS)",
        "Microsoft Azure",
        "MEDDIC / MEDDPICC",
        "Applied AI",
      ],
      award: [
        "2025 Datadog SE Overachiever of the Year",
        "2x Datadog SE of the Quarter (2026 Q1, 2026 Q3)",
        "#1 Solutions Architect Company-Wide at Appen",
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Associate Cloud Engineer Certification",
          identifier: "d770e50ed7864992b13055b72bd3e099",
          url: "https://www.credly.com/badges/3df94913-02f6-4bd3-ad07-dea8c630c6b1",
          recognizedBy: { "@type": "Organization", name: "Google Cloud" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "MCP: Automation in Production",
          identifier: "ryanjrichards",
          url: "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-26.png",
          recognizedBy: { "@type": "Organization", name: "Hugging Face" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Fundamentals of MCP",
          identifier: "ryanjrichards",
          url: "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-10.png",
          recognizedBy: { "@type": "Organization", name: "Hugging Face" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "AWS Certified AI Practitioner Early Adopter",
          identifier: "609d743f-f2e9-4c64-8a3a-66bb940c46ef",
          url: "https://www.credly.com/badges/609d743f-f2e9-4c64-8a3a-66bb940c46ef",
          recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Microsoft Certified: Azure Fundamentals",
          identifier: "C1A3FB6AB6DB3F2C",
          url: "https://learn.microsoft.com/api/credentials/share/en-us/RyanJRichards/C1A3FB6AB6DB3F2C?sharingId",
          recognizedBy: { "@type": "Organization", name: "Microsoft" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "3 Pillar Demo Certified Sales Engineer",
          identifier: "70e10315-2573-44f8-9758-4bedbb6a924d",
          url: "https://datadog.docebosaas.com/share/v1/gamification/assigned_badge/70e10315-2573-44f8-9758-4bedbb6a924d/shared?lang=en&t=1758286870959",
          recognizedBy: { "@type": "Organization", name: "Datadog" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "AWS Certified Cloud Practitioner",
          identifier: "7ba87c0d-c2c5-4ba2-b494-c6e7fd7aa286",
          url: "https://www.credly.com/badges/7ba87c0d-c2c5-4ba2-b494-c6e7fd7aa286",
          recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Datadog Certified: APM & Distributed Tracing Fundamentals",
          identifier: "c8dd84d7-dd02-429a-a98d-0e1f1ccabb03",
          url: "https://www.credly.com/badges/c8dd84d7-dd02-429a-a98d-0e1f1ccabb03",
          recognizedBy: { "@type": "Organization", name: "Datadog" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Datadog Certified: Log Management Fundamentals",
          identifier: "b9e7ea8c-3c0c-48e2-a716-24345336b98a",
          url: "https://www.credly.com/badges/b9e7ea8c-3c0c-48e2-a716-24345336b98a",
          recognizedBy: { "@type": "Organization", name: "Datadog" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Datadog Certified: Datadog Fundamentals",
          recognizedBy: { "@type": "Organization", name: "Datadog" },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('color-scheme')||localStorage.getItem('theme');if(s==='light'||s==='dark'){var ms=document.querySelectorAll('meta[name="color-scheme"]');ms.forEach(function(m,i){if(i===0){m.content=s;}else{m.remove();}});}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${geist.variable} ${newsreader.variable} font-sans antialiased bg-white text-racing-900 dark:bg-racing-950 dark:text-tan-50`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-tan-400 focus:text-racing-950 focus:rounded focus:font-semibold"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <DatadogRum />
        <WebMcpTools />
        {children}
      </body>
    </html>
  );
}
