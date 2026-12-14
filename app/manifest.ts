import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ryan J. Richards",
    short_name: "RJR",
    description:
      "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9f7f4",
    theme_color: "#1b4a36",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  };
}
