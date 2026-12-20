/**
 * The press kit on /contact: the approved headshot and a short bio that
 * podcast hosts and writers can quote as written. Keep the bio to two
 * sentences, and keep it in step with the Person schema in app/layout.tsx.
 */
import { BASE_LOCATION } from "./location";

export const PRESS_BIO = `Ryan J. Richards is an Enterprise Account Executive at CoreStory, based in ${BASE_LOCATION.label}, helping engineering teams modernize legacy systems and make AI coding reliable in production. Before CoreStory, Ryan was a Senior Enterprise Sales Engineer at Datadog and its 2025 SE Overachiever of the Year.`;

export const HEADSHOT = {
  src: "/profile.jpg",
  width: 800,
  height: 800,
  alt: "Headshot of Ryan J. Richards",
  fileName: "ryan-j-richards-headshot.jpg",
} as const;
