import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Ryan J. Richards",
    description:
      "Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.",
    siteName: "Ryan J. Richards",
    url: "/resume",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Resume | Ryan J. Richards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Ryan J. Richards",
    description:
      "Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.",
    images: ["/opengraph-image"],
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
