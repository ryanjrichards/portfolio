import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ryanjrichards.io"),
  title: "Ryan J. Richards | Enterprise Account Executive",
  description:
    "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio, helping engineering leaders turn codebase complexity into continuous developer context.",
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
    title: "Ryan J. Richards | Enterprise Account Executive",
    description:
      "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio, helping engineering leaders turn codebase complexity into continuous developer context.",
    type: "website",
    siteName: "Ryan J. Richards",
    url: "/",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Ryan J. Richards | Enterprise Account Executive" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryan J. Richards | Enterprise Account Executive",
    description:
      "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio, helping engineering leaders turn codebase complexity into continuous developer context.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ryan J. Richards",
    jobTitle: "Enterprise Account Executive",
    worksFor: {
      "@type": "Organization",
      name: "CoreStory",
    },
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
      <body className={`${geist.variable} font-sans antialiased bg-white text-espresso-900 dark:bg-espresso-950 dark:text-espresso-50`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
