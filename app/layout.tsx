import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import DatadogRum from "./components/DatadogRum";
import Providers from "./components/Providers";
import PageViewTracker from "./components/PageViewTracker";
import ReferrerCapture from "./components/ReferrerCapture";
import Chat from "./components/Chat";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ryanjrichards.io"),
  title: "Ryan J. Richards | Enterprise Sales Engineer",
  description:
    "Ryan J. Richards is an Enterprise Sales Engineer based in Greater Cleveland, Ohio, helping organizations identify and adopt technology solutions that drive real business outcomes.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "Ryan J. Richards | Enterprise Sales Engineer",
    description:
      "Ryan J. Richards is an Enterprise Sales Engineer based in Greater Cleveland, Ohio, helping organizations identify and adopt technology solutions that drive real business outcomes.",
    type: "website",
    siteName: "Ryan J. Richards",
    url: "/",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Ryan J. Richards | Enterprise Sales Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryan J. Richards | Enterprise Sales Engineer",
    description:
      "Ryan J. Richards is an Enterprise Sales Engineer based in Greater Cleveland, Ohio, helping organizations identify and adopt technology solutions that drive real business outcomes.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ryan J. Richards",
    jobTitle: "Enterprise Sales Engineer",
    email: "ryan@ryanjrichards.io",
    url: "https://ryanjrichards.io",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Greater Cleveland",
      addressRegion: "Ohio",
      addressCountry: "US",
    },
    sameAs: [
      "https://github.com/ryanjrichards",
      "https://www.linkedin.com/in/ryanjrichards/",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ryan J. Richards",
    url: "https://ryanjrichards.io",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://ryanjrichards.io/?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  },
];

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
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(s===null&&d))document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${geist.variable} font-sans antialiased bg-white text-gray-900`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <DatadogRum />
        <ReferrerCapture />
        <PageViewTracker />
        <Providers>{children}</Providers>
        <Chat />
      </body>
    </html>
  );
}
