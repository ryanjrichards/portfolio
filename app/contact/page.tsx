import type { Metadata } from "next";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PressKit from "../components/PressKit";
import { DEFAULT_OG_IMAGE_URL } from "../lib/og-url";

const TITLE = "Contact";
const DESCRIPTION =
  "Contact Ryan J. Richards about legacy modernization, AI coding adoption, or CoreStory: send a message, email, or book a call. Press kit with headshot and short bio.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
    siteName: "Ryan J. Richards",
    url: "/contact",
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

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://ryanjrichards.io/contact#webpage",
      url: "https://ryanjrichards.io/contact",
      name: `${TITLE} | Ryan J. Richards`,
      description: DESCRIPTION,
      isPartOf: { "@id": "https://ryanjrichards.io/#website" },
      about: { "@id": "https://ryanjrichards.io/#person" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ryanjrichards.io" },
        { "@type": "ListItem", position: 2, name: TITLE, item: "https://ryanjrichards.io/contact" },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Contact asPage />
        <PressKit />
      </main>
      <Footer />
    </>
  );
}
