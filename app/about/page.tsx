import type { Metadata } from "next";
import BeyondWork from "../components/BeyondWork";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { DEFAULT_OG_IMAGE_URL } from "../lib/og-url";

const TITLE = "Beyond Work: Places & Interests";
const DESCRIPTION =
  "Ryan J. Richards outside of work: the places he has lived across the US, Malaysia, China and Singapore, and his cars and motorcycles.";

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
    images: [{ url: DEFAULT_OG_IMAGE_URL, width: 1200, height: 630, alt: `${TITLE} | Ryan J. Richards` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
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
        { "@type": "ListItem", position: 2, name: TITLE, item: "https://ryanjrichards.io/about" },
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
        <BeyondWork />
      </main>
      <Footer />
    </>
  );
}
