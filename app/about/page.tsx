import type { Metadata } from "next";
import AboutContent from "../components/AboutContent";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { BASE_LOCATION } from "../lib/location";

const TITLE = "About: Global Perspective, Technical Roots";
const DESCRIPTION = `About Ryan J. Richards, Enterprise AE at CoreStory in ${BASE_LOCATION.label}: his path from engineer to sales engineer to AE, how he works, the places he has lived across the US, the UK, Malaysia, China and Singapore, his community work, and his cars and motorcycles.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
    siteName: "Ryan J. Richards",
    url: "/about",
    locale: "en_US",
    type: "website",
    // The share image comes from app/about/opengraph-image.tsx.
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://ryanjrichards.io/about#webpage",
      url: "https://ryanjrichards.io/about",
      name: `${TITLE} | Ryan J. Richards`,
      description: DESCRIPTION,
      isPartOf: { "@id": "https://ryanjrichards.io/#website" },
      about: { "@id": "https://ryanjrichards.io/#person" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ryanjrichards.io" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://ryanjrichards.io/about" },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
