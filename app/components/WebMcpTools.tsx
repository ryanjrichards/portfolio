"use client";

import { useWebMCP } from "use-webmcp-tool";
import { BOOKING_URL } from "../lib/booking";
import type { Domain } from "../lib/certifications";
import { BASE_LOCATION } from "../lib/location";

const CERTIFICATION_DOMAINS: readonly Domain[] = ["All", "Cloud", "AI & MCP", "Observability"];

const PROFILE_INPUT_SCHEMA = {
  type: "object",
  properties: {},
} as const;

const PROFILE_OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    name: { type: "string" },
    title: { type: "string" },
    company: { type: "string" },
    location: { type: "string" },
    email: { type: "string" },
    bookingUrl: { type: ["string", "null"] },
    links: {
      type: "object",
      properties: {
        portfolio: { type: "string" },
        resume: { type: "string" },
        writing: { type: "string" },
        architecture: { type: "string" },
        llmsTxt: { type: "string" },
        llmsFullTxt: { type: "string" },
        linkedin: { type: "string" },
        github: { type: "string" },
        credly: { type: "string" },
        huggingface: { type: "string" },
      },
      required: ["portfolio", "resume", "writing", "architecture", "linkedin"],
    },
  },
  required: ["name", "title", "company", "location", "email", "links"],
} as const;

const WRITING_INPUT_SCHEMA = {
  type: "object",
  properties: {
    query: {
      type: "string",
      description: "Optional keywords to match against article titles, tags, or body text.",
    },
  },
} as const;

const WRITING_OUTPUT_SCHEMA = {
  anyOf: [
    {
      type: "object",
      properties: {
        articles: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              slug: { type: "string" },
              url: { type: "string" },
              markdownUrl: { type: "string" },
              publishedAt: { type: "string" },
              readingTime: { type: "string" },
              tags: { type: "array", items: { type: "string" } },
              description: { type: "string" },
            },
            required: ["title", "slug", "url", "markdownUrl", "publishedAt", "readingTime", "tags", "description"],
          },
        },
      },
      required: ["articles"],
    },
    {
      type: "object",
      properties: { error: { type: "string" } },
      required: ["error"],
    },
  ],
} as const;

const CERTIFICATIONS_INPUT_SCHEMA = {
  type: "object",
  properties: {
    domain: {
      type: "string",
      enum: ["All", "Cloud", "AI & MCP", "Observability"],
      default: "All",
      description: "Certification domain filter.",
    },
  },
} as const;

const CERTIFICATIONS_OUTPUT_SCHEMA = {
  anyOf: [
    {
      type: "object",
      properties: {
        certifications: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              issuer: { type: "string" },
              issued: { type: "string" },
              domain: { type: "string" },
              credentialId: { type: ["string", "null"] },
              credentialUrl: { type: ["string", "null"] },
            },
            required: ["name", "issuer", "issued", "domain"],
          },
        },
      },
      required: ["certifications"],
    },
    {
      type: "object",
      properties: {
        error: { type: "string" },
        allowedDomains: { type: "array", items: { type: "string" } },
      },
      required: ["error", "allowedDomains"],
    },
  ],
} as const;

const PROFILE_ANNOTATIONS = { readOnlyHint: true } as const;
const WRITING_ANNOTATIONS = { readOnlyHint: true } as const;
const CERTIFICATIONS_ANNOTATIONS = { readOnlyHint: true } as const;

/** Registers read-only WebMCP tools for Chromium browser agents using use-webmcp-tool. */
export default function WebMcpTools() {
  useWebMCP({
    name: "get_profile_summary",
    description:
      "Returns Ryan J. Richards's executive profile summary, current role, booking link, and authoritative URLs. Use when asked who Ryan is or how to reach him.",
    inputSchema: PROFILE_INPUT_SCHEMA,
    outputSchema: PROFILE_OUTPUT_SCHEMA,
    annotations: PROFILE_ANNOTATIONS,
    execute() {
      return {
        name: "Ryan J. Richards",
        title: "Enterprise Account Executive",
        company: "CoreStory",
        location: BASE_LOCATION.label,
        email: "ryan@ryanjrichards.io",
        bookingUrl: BOOKING_URL,
        links: {
          portfolio: "https://ryanjrichards.io/",
          resume: "https://ryanjrichards.io/resume",
          writing: "https://ryanjrichards.io/writing",
          architecture: "https://ryanjrichards.io/architecture",
          llmsTxt: "https://ryanjrichards.io/llms.txt",
          llmsFullTxt: "https://ryanjrichards.io/llms-full.txt",
          linkedin: "https://www.linkedin.com/in/ryanjrichards/",
          github: "https://github.com/ryanjrichards",
          credly: "https://www.credly.com/users/ryanjrichards",
          huggingface: "https://huggingface.co/ryanjrich",
        },
      };
    },
  });

  useWebMCP<{ query?: unknown }>({
    name: "search_writing",
    description:
      "Searches Ryan J. Richards's original essays and field notes. Use when asked about his writing on code intelligence, MCP, enterprise sales, or site architecture.",
    inputSchema: WRITING_INPUT_SCHEMA,
    outputSchema: WRITING_OUTPUT_SCHEMA,
    annotations: WRITING_ANNOTATIONS,
    async execute({ query } = {}) {
      if (query !== undefined && typeof query !== "string") {
        return { error: "Query must be a string." };
      }

      const term = (query ?? "").trim().toLowerCase();
      const { getAllPosts } = await import("../lib/writing");
      const allPosts = getAllPosts();
      const matched = term
        ? allPosts.filter((post) => {
            const haystack = [
              post.title,
              post.subtitle,
              post.description,
              ...post.tags,
              ...post.sections.flatMap((s) => [
                s.heading,
                ...s.paragraphs,
                ...(s.bullets?.flatMap((b) => [b.label ?? "", b.text]) ?? []),
                s.callout?.title ?? "",
                s.callout?.body ?? "",
                s.codeBlock?.code ?? "",
                ...(s.closingParagraphs ?? []),
              ]),
            ]
              .join(" ")
              .toLowerCase();
            return haystack.includes(term);
          })
        : allPosts;

      return {
        articles: matched.map((post) => ({
          title: post.title,
          slug: post.slug,
          url: `https://ryanjrichards.io/writing/${post.slug}`,
          markdownUrl: `https://ryanjrichards.io/writing/${post.slug}/md`,
          publishedAt: post.publishedAt,
          readingTime: post.readingTime,
          tags: post.tags,
          description: post.description,
        })),
      };
    },
  });

  useWebMCP<{ domain?: unknown }>({
    name: "list_certifications",
    description:
      "Lists Ryan J. Richards's verified technical certifications, optionally filtered by domain.",
    inputSchema: CERTIFICATIONS_INPUT_SCHEMA,
    outputSchema: CERTIFICATIONS_OUTPUT_SCHEMA,
    annotations: CERTIFICATIONS_ANNOTATIONS,
    async execute({ domain = "All" } = {}) {
      if (typeof domain !== "string" || !CERTIFICATION_DOMAINS.includes(domain as Domain)) {
        return {
          error: "Unsupported certification domain.",
          allowedDomains: [...CERTIFICATION_DOMAINS],
        };
      }

      const { certifications } = await import("../lib/certifications");
      const filtered =
        domain === "All"
          ? certifications
          : certifications.filter((cert) => cert.domain === domain);

      return {
        certifications: filtered.map((cert) => ({
          name: cert.name,
          issuer: cert.issuer,
          issued: cert.issued,
          domain: cert.domain,
          credentialId: cert.credentialId ?? null,
          credentialUrl: cert.credentialUrl ?? null,
        })),
      };
    },
  });

  return null;
}
