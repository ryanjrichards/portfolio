import type { Metadata } from "next";
import Certifications from "../components/Certifications";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { DEFAULT_OG_IMAGE_URL } from "../lib/og-url";

const TITLE = "Expertise & Certifications";
const DESCRIPTION =
  "Ryan J. Richards's core expertise and verified certifications across Google Cloud, AWS, Microsoft Azure, Datadog observability, and Model Context Protocol (MCP).";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/certifications" },
  openGraph: {
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
    siteName: "Ryan J. Richards",
    url: "/certifications",
    locale: "en_US",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE_URL, width: 1200, height: 630, alt: `${TITLE} | Ryan J. Richards` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

// The credentials themselves are already listed as hasCredential on the
// site-wide Person node in layout.tsx; this page only links to it.
const certificationsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://ryanjrichards.io/certifications#webpage",
      url: "https://ryanjrichards.io/certifications",
      name: `${TITLE} | Ryan J. Richards`,
      description: DESCRIPTION,
      isPartOf: { "@id": "https://ryanjrichards.io/#website" },
      about: { "@id": "https://ryanjrichards.io/#person" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ryanjrichards.io" },
        { "@type": "ListItem", position: 2, name: TITLE, item: "https://ryanjrichards.io/certifications" },
      ],
    },
  ],
};

export default function CertificationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(certificationsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Certifications />
      </main>
      <Footer />
    </>
  );
}
