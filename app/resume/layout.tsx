import type { Metadata } from "next";
import { BASE_LOCATION } from "../lib/location";

export const metadata: Metadata = {
  title: "Resume",
  description:
    `Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in ${BASE_LOCATION.label}. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.`,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Ryan J. Richards",
    description:
      `Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in ${BASE_LOCATION.label}. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.`,
    siteName: "Ryan J. Richards",
    url: "/resume",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Ryan J. Richards",
    description:
      `Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in ${BASE_LOCATION.label}. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.`,
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
