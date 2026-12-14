import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume | Ryan J. Richards",
  description:
    "Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Ryan J. Richards",
    description:
      "Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.",
    url: "/resume",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Ryan J. Richards",
    description:
      "Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio. Experience in enterprise software sales, technical demonstrations, and driving business outcomes.",
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
