/**
 * Copy for /about. Every claim here also appears elsewhere on the site (the resume, the press bio,
 * or one of the linked posts), so the page tells the same story in a more personal voice.
 */
import { BASE_LOCATION } from "./location";

export const ABOUT_HEADLINE = "Global perspective, technical roots";

/** Two sentences, first person; the third-person version is PRESS_BIO in press.ts. */
export const ABOUT_INTRO = [
  `I'm an Enterprise Account Executive at CoreStory, based in ${BASE_LOCATION.label}, helping engineering teams modernize legacy systems and make AI coding reliable in production.`,
  "Before that I spent eight years on the technical side of enterprise deals, most recently as a Senior Enterprise Sales Engineer at Datadog.",
];

/** The career arc in one paragraph (kept under 90 words). */
export const ABOUT_ARC =
  "I studied Information Science at the University of Pittsburgh, with a minor in Mandarin, and I've lived in nine places across five countries since. My career started hands-on, as an applied engineer and technical account manager at Lakeside Software, then moved into pre-sales: sales engineer at Thentia, applied AI solutions architect at Appen, and sales engineer at Datadog. At CoreStory I own the deal end to end, and I still check the claim against the source.";

export type Principle = { title: string; body: string; link: { href: string; label: string } };

export const ABOUT_PRINCIPLES: Principle[] = [
  {
    title: "Discovery before demos",
    body: "A first call should feel like a technical working session. I scope a proof of value with exit criteria the engineering team agrees to before anyone sees a demo.",
    link: { href: "/writing/senior-se-to-enterprise-ae-discovery", label: "How I run discovery" },
  },
  {
    title: "Speak both languages",
    body: "Engineers want evidence and executives want outcomes. Years as a sales engineer taught me to give each the same facts in the form they need.",
    link: { href: "/use-cases", label: "Use cases with sourced outcomes" },
  },
  {
    title: "Build in public, like production",
    body: "This site runs with the monitoring, tests and CI I'd expect from a customer's service, so what I say about tooling comes from using it.",
    link: { href: "/writing/instrumenting-a-personal-site-like-production", label: "How this site is built" },
  },
];
