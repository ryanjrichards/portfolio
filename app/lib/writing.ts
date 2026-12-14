export type WritingSection = {
  heading: string;
  paragraphs: string[];
};

export type WritingPost = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  tags: string[];
  sections: WritingSection[];
};

const posts: WritingPost[] = [
  {
    slug: "enterprise-ai-coding-agents-context-wall",
    title: "Why Enterprise AI Coding Agents Hit a Context Wall (and How MCP Changes the Economics)",
    subtitle: "Moving from ephemeral vector search and repeated discovery to persistent codebase intelligence.",
    description:
      "Why Fortune 1000 AI coding initiatives burn tokens re-discovering system architecture every session, and how persistent code intelligence over Model Context Protocol (MCP) lifts coverage from 4–36% to 40–74%.",
    publishedAt: "2026-12-14T10:00:00-05:00",
    updatedAt: "2026-12-14T10:00:00-05:00",
    readingTime: "5 min read",
    tags: ["Code Intelligence", "MCP", "Enterprise AI"],
    sections: [
      {
        heading: "The hidden tax in enterprise AI adoption",
        paragraphs: [
          "Across financial services, insurance, healthcare, telecom, retail, and logistics, engineering organizations rarely struggle to get AI coding agents to generate syntax. Where initiatives stall is architectural accuracy: understanding the implicit business rules, legacy invariants, cross-service side effects, and domain constraints accumulated over years of production changes.",
          "Without persistent context, every new coding session starts from zero. Agents grep, open files, guess call chains, and re-derive the same architecture repeatedly—spending tokens and engineer review time on rediscovery before writing a single reliable line of code.",
        ],
      },
      {
        heading: "Why RAG and vector search fall short on complex codebases",
        paragraphs: [
          "Semantic chunk search helps locate files that look textually similar to a prompt, but enterprise software behavior is relational rather than lexical. A billing calculation, a regulatory validation gate, or an authentication edge case often spans multiple modules, configuration manifests, and deployment boundaries.",
          "When an agent only sees top-k text snippets, it misses the rules connecting them. That gap shows up directly in engineering benchmarks: without persistent codebase context, agents fix or flag roughly 4–36% of complex architectural tasks reliably.",
        ],
      },
      {
        heading: "Persistent knowledge graphs exposed via Model Context Protocol",
        paragraphs: [
          "Persistent code intelligence flips the model from ad-hoc search to shared architectural truth. By analyzing a repository once into a structured knowledge graph of capabilities, features, symbols, call sites, and source-verified business rules—and serving that graph over Model Context Protocol (MCP)—both human engineers and AI coding agents query the exact same system understanding.",
          "In CoreStory's Context Benchmark across complex enterprise repositories, giving agents persistent MCP context increases architectural coverage to 40–74% (up to 2x+ higher), while compressing onboarding, modernization, and review cycles.",
        ],
      },
    ],
  },
  {
    slug: "senior-se-to-enterprise-ae-discovery",
    title: "From Senior Enterprise SE to Enterprise AE: What Engineering Leaders Actually Want in Discovery",
    subtitle: "Lessons from eight years across Applied Engineering, Pre-Sales Architecture, Datadog, and CoreStory.",
    description:
      "How hands-on engineering roots and pre-sales discipline compress Fortune 1000 enterprise deal cycles, earn early CTO/VP Engineering credibility, and bridge technical proof with executive ROI.",
    publishedAt: "2026-12-08T10:00:00-05:00",
    updatedAt: "2026-12-08T10:00:00-05:00",
    readingTime: "4 min read",
    tags: ["Enterprise Sales", "MEDDPICC", "Engineering Leadership"],
    sections: [
      {
        heading: "Credibility is earned in the first ten minutes",
        paragraphs: [
          "CTOs and VPs of Engineering can spot a generic pitch deck within minutes. Starting my career writing SQL and PowerShell integrations as an Applied Engineer at Lakeside Software—before progressing through Technical Account Management, Sales Engineering at Thentia, Applied AI Solutions Architecture at Appen, and Senior Enterprise Sales Engineering at Datadog—taught me that technical empathy is the fastest path to real commercial clarity.",
          "When you can speak fluently about distributed tracing, CI/CD boundaries, model evaluation pipelines, or multi-million-line legacy monoliths, discovery stops feeling like an interrogation and becomes an architectural working session.",
        ],
      },
      {
        heading: "Separating proof-of-value from feature tours",
        paragraphs: [
          "Across 30+ Fortune 1000 accounts at Datadog and six- and seven-figure enterprise cycles at Appen and Thentia, the deals that stalled almost always shared the same flaw: an open-ended trial without agreed success criteria. High-velocity enterprise cycles anchor every technical validation step to an executive business outcome—whether that is incident reduction, digital revenue protection, engineering throughput, or modernization risk.",
          "Applying MEDDIC and MEDDPICC rigor isn't about filling out CRM fields; it is how you ensure the technical champion, security reviewers, procurement, and the economic buyer are solving the same problem on the same timeline.",
        ],
      },
      {
        heading: "Bridging engineering truth and executive economics",
        paragraphs: [
          "As an Enterprise Account Executive at CoreStory, my goal on every engagement is simple: respect engineering leaders' time, diagnose where codebase complexity is actually slowing delivery or stalling AI coding agent adoption, and quantify the business case cleanly enough for the boardroom.",
        ],
      },
    ],
  },
  {
    slug: "instrumenting-a-personal-site-like-production",
    title: "Instrumenting a Personal Portfolio Like Production: CoreStory v3, Datadog RUM, and 100/100 Lighthouse",
    subtitle: "Why I run a living knowledge graph, real-user telemetry, source maps, and strict CSP on a personal site.",
    description:
      "A technical walkthrough of running CoreStory v3 over MCP, Datadog Browser RUM, Logs, Source Maps, Code Security v1.7, and strict edge security to hit 100×4 Lighthouse and 3/3 Agentic Browsing.",
    publishedAt: "2026-12-02T10:00:00-05:00",
    updatedAt: "2026-12-02T10:00:00-05:00",
    readingTime: "5 min read",
    tags: ["CoreStory", "Datadog", "Web Performance"],
    sections: [
      {
        heading: "Sell the discipline by practicing it",
        paragraphs: [
          "If you partner with CTOs and VPs of Engineering on code intelligence, observability, and cloud modernization, your own digital footprint shouldn't be a black-box template. I treat ryanjrichards.io as a small production workload built on Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4 inside a self-hosted Node 22 Docker container behind Cloudflare.",
          "Every change flows through GitHub Actions CI (ESLint, TypeScript typecheck, production build) before a self-hosted runner deploys the verified commit SHA.",
        ],
      },
      {
        heading: "Living Intelligence + full-stack Datadog telemetry",
        paragraphs: [
          "On the engineering side, the repository is indexed into a local CoreStory v3 knowledge graph (48 files, 6 capabilities, 23 feature findings, 304 extracted rules, and 647 symbols) exposed over stdio MCP so coding agents inspect real architectural invariants instead of guessing.",
          "In production, Datadog Browser RUM v7 and Browser Logs initialize asynchronously via requestIdleCallback with mask-user-input privacy, capturing UTM attribution and structured funnel events. CI uploads Next.js browser source maps tagged to the commit SHA, while the production Dockerfile strips *.map files before shipping.",
        ],
      },
      {
        heading: "Performance, security, and agentic discoverability together",
        paragraphs: [
          "Strict security headers—1-year HSTS, X-Frame-Options: DENY, explicit Content-Security-Policy directives, and same-origin CORP—coexist with 100/100 scores across Performance, Accessibility, Best Practices, and SEO plus 3/3 on Lighthouse Agentic Browsing. Machine-readable Schema.org JSON-LD, verified credential URLs, /llms.txt, /llms-full.txt, and per-post Markdown routes make the site equally legible to human executives, Google Search, and AI agents.",
        ],
      },
    ],
  },
];

/** Returns all writing posts sorted newest-first. */
export function getAllPosts(): WritingPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/** Finds a single writing post by its URL slug. */
export function getPostBySlug(slug: string): WritingPost | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Formats an ISO 8601 date string into a readable US English date. */
export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  }).format(new Date(iso));
}

/** Converts a WritingPost into clean standalone Markdown for AI agents and readers. */
export function postToMarkdown(post: WritingPost): string {
  const lines: string[] = [
    `# ${post.title}`,
    "",
    `> ${post.subtitle}`,
    "",
    `- **Author:** Ryan J. Richards (Enterprise Account Executive at CoreStory)`,
    `- **Published:** ${post.publishedAt}`,
    `- **Updated:** ${post.updatedAt}`,
    `- **Reading Time:** ${post.readingTime}`,
    `- **Tags:** ${post.tags.join(", ")}`,
    `- **Canonical URL:** https://ryanjrichards.io/writing/${post.slug}`,
    "",
    post.description,
  ];

  for (const section of post.sections) {
    lines.push("", `## ${section.heading}`);
    for (const paragraph of section.paragraphs) {
      lines.push("", paragraph);
    }
  }

  lines.push(
    "",
    "---",
    "",
    "More at [ryanjrichards.io](https://ryanjrichards.io/) · [All Writing](https://ryanjrichards.io/writing) · [Full Profile (Markdown)](https://ryanjrichards.io/llms-full.txt)"
  );

  return lines.join("\n") + "\n";
}
