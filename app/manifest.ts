import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ryan J. Richards",
    short_name: "RJR",
    description:
      "Ryan J. Richards is an Enterprise Account Executive at CoreStory based in Greater Cleveland, Ohio.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ef",
    theme_color: "#0e3225",
    icons: [
      {
        src: "/icon",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
