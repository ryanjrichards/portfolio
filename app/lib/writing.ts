export type WritingBullet = {
  label?: string;
  text: string;
};

export type WritingSection = {
  heading: string;
  paragraphs: string[];
  bullets?: WritingBullet[];
  codeBlock?: {
    label?: string;
    code: string;
  };
  callout?: {
    title: string;
    body: string;
  };
  closingParagraphs?: string[];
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
    subtitle:
      "Why generating 30% more code is stalling at code review—and how persistent codebase knowledge graphs over Model Context Protocol close the hidden business-rule gap.",
    description:
      "Why Fortune 1000 AI coding pilots stall in code review—with Harvard/Jellyfish and LinearB telemetry—and how persistent code intelligence over MCP lifts hidden-rule accuracy from 4–36% to 40–74%.",
    publishedAt: "2026-12-14T10:00:00-05:00",
    updatedAt: "2026-12-14T13:15:00-05:00",
    readingTime: "5 min read",
    tags: ["Code Intelligence", "MCP", "Enterprise AI"],
    sections: [
      {
        heading: "The code-generation illusion and the review bottleneck",
        paragraphs: [
          "Across financial services, insurance, healthcare, telecom, retail, and logistics, engineering organizations no longer struggle to get AI coding agents to generate plausible syntax. The surprise over the past year is how little that raw generation speed moves shipped software velocity once a codebase crosses a few hundred thousand lines.",
          "Empirical engineering telemetry explains why. In the Harvard working paper Artificial Intelligence in the Firm: Bottlenecks in Software Production, researchers Fiona Chen and James Stratton analyzed Jellyfish engineering data across hundreds of companies adopting AI coding tools. When teams rolled out coding agents, engineers produced roughly 30% more lines of code and opened 23% more pull requests—yet completed issues and delivered features showed no statistically significant surge. The constraint shifted downstream: PR code review time jumped 49%.",
          "LinearB's benchmark analysis across more than 8.1 million pull requests tells the same story from the review queue. Agentic AI pull requests wait up to 5.3x longer for initial reviewer pickup at the 75th percentile (17.6 hours versus 3.4 hours for human-written work), and only 32.7% of AI-generated PRs merge within 30 days compared with 84.4% for human pull requests. Generating diffs is cheap; validating that a diff respects system-wide behavior is expensive.",
        ],
      },
      {
        heading: "Why big context windows and vector RAG miss architectural invariants",
        paragraphs: [
          "The default industry fix has been larger context windows paired with grep loops or chunk-and-embed vector RAG. Those techniques handle local edits well, yet enterprise software is not prose—it is a dense graph of call sites, conditional state transitions, batch side effects, configuration overrides, and implicit domain invariants accumulated over years of production fixes.",
          "Consider a seemingly straightforward ticket: adjust a regional fee or eligibility check in a core billing service. A coding agent runs grep, locates PaymentService.calculateFee(), updates the formula, and writes unit tests that pass. What lexical search never shows is the nightly reconciliation job in another module assuming a legacy rounding rule, an upstream middleware gateway short-circuiting the path for grandfathered accounts, and a regulatory audit logger expecting an invariant state at persistence time.",
          "At 200k or 1M tokens, stuffing raw files into a prompt runs straight into latency overhead, repeated rediscovery token burn, and the well-documented lost-in-the-middle degradation. Knowing where search works versus where it breaks is critical before committing engineering budget:",
        ],
        bullets: [
          {
            label: "Where grep and vector RAG work well",
            text: "Small greenfield repositories, isolated UI components, localized bug fixes, test scaffolding, and well-modularized microservices where all rules live in one folder.",
          },
          {
            label: "Where they hit a wall",
            text: "Multi-hundred-thousand-line monoliths, decade-old COBOL, Java, or .NET estates, cross-service workflows, and tickets whose real constraints live outside the files named in the prompt.",
          },
        ],
      },
      {
        heading: "What actually breaks in enterprise repos: unstated business rules",
        paragraphs: [
          "Benchmarking frontier models only on self-contained open-source bug reports masks this failure mode. Open-source benchmark issues tend to name the exact component, reproduce cleanly in a local container, and carry thin historical baggage. Real enterprise Jira tickets rarely enumerate every legacy rule a developer has to protect.",
          "CoreStory's V3 benchmark was designed specifically to measure that hidden-rule gap. Frontier coding agents from OpenAI and Anthropic were evaluated on realistic change tickets embedded inside legacy repositories of up to 250,000+ lines across COBOL, Java, and Python—where each ticket intentionally omitted a critical business rule residing elsewhere in the system.",
          "Working alone with standard file inspection tools, frontier models fixed or flagged the missing business rule in only 4% to 36% of attempts. The failures were rarely syntax bugs; the agents wrote clean code that silently violated unstated rules two modules away. When connected to CoreStory V3's ontology-driven knowledge graph over Model Context Protocol (MCP), performance rose to 40% to 74%—a 2x to 3x+ lift on the exact same models and tickets.",
        ],
      },
      {
        heading: "How persistent code intelligence over MCP changes the economics",
        paragraphs: [
          "Persistent code intelligence shifts discovery from an ephemeral per-session tax into a shared architectural asset. Instead of paying every developer and every coding agent to re-crawl directories from scratch on Monday morning, an ingestion pipeline parses Abstract Syntax Trees, resolves call graphs, maps domain capabilities, and extracts source-verified business rules tied down to exact file paths and line numbers.",
          "Exposing that living knowledge graph over Model Context Protocol lets Claude Code, Cursor, GitHub Copilot, and Codex query architectural truth directly before proposing a single diff. Agents ask what rules govern a capability, which callers depend on a symbol, and what edge cases a ticket omits—while human reviewers inspect citations tied directly to source lines.",
        ],
        callout: {
          title: "The CTO takeaway",
          body: "Persistent context ROI isn't measured solely in saved input tokens. It is recovering senior staff bandwidth from endless PR babysitting, catching silent regressions before review opens, and aligning humans and AI agents on one system truth.",
        },
      },
      {
        heading: "Four diagnostics to run on your AI coding pilot this week",
        paragraphs: [
          "If your organization is seeing higher commit volume without matching delivery throughput, run four checks on current engineering telemetry before buying more seat licenses:",
        ],
        bullets: [
          {
            label: "AI PR merge rate vs. human baseline",
            text: "Separate AI-assisted or agentic PRs from unassisted PRs over 30 days. A sharp gap like the 32.7% vs. 84.4% LinearB split points directly to context and trust failures.",
          },
          {
            label: "First-pickup and review-time delta",
            text: "Measure whether senior engineers are pausing work on strategic roadmap items because AI diffs require manual architectural forensic checks.",
          },
          {
            label: "Discovery vs. editing turn ratio",
            text: "Inspect agent session traces. If 60%+ of turns and tokens go to grepping files and guessing call paths, your bottlenecks are architectural context, not model reasoning.",
          },
          {
            label: "Invariant citation before coding",
            text: "Require coding agents to list cross-module business rules and downstream callers with file-and-line references before they modify core domain paths.",
          },
        ],
      },
    ],
  },
  {
    slug: "senior-se-to-enterprise-ae-discovery",
    title: "From Senior Enterprise SE to Enterprise AE: What Engineering Leaders Actually Want in Discovery",
    subtitle:
      "Field notes from eight years across applied engineering, pre-sales architecture, Datadog, and CoreStory on turning first calls into technical working sessions.",
    description:
      "How shifting from Senior Enterprise SE to Enterprise AE changes discovery, proof-of-value exit criteria, and MEDDPICC execution when partnering with CTOs and VPs of Engineering.",
    publishedAt: "2026-12-08T10:00:00-05:00",
    updatedAt: "2026-12-14T13:15:00-05:00",
    readingTime: "5 min read",
    tags: ["Enterprise Sales", "MEDDPICC", "Engineering Leadership"],
    sections: [
      {
        heading: "The hardest mental shift from SE to AE",
        paragraphs: [
          "Early in my career writing SQL and PowerShell integrations as an Applied Engineer at Lakeside Software—and through roles in Technical Account Management, Sales Engineering at Thentia, Applied AI Solutions Architecture at Appen, and Senior Enterprise SE at Datadog—the success condition felt clean: diagnose the technical root cause and prove the architecture works.",
          "Moving into the Enterprise Account Executive seat at CoreStory forced a sharper discipline. Proving a product works is necessary, yet nowhere near sufficient for a Fortune 1000 enterprise deal. An SE naturally asks, 'How do we make this technically succeed?' An AE has to answer a harder question alongside the executive team: 'Is this problem urgent enough to displace a funded Q3 priority, and who owns the business risk if nothing changes?'",
          "Carrying engineering roots into an AE role only creates leverage if you drop the urge to answer every technical question yourself and instead use your fluency to get both technical champions and budget owners to truth faster.",
        ],
      },
      {
        heading: "Earning credibility in the first ten minutes",
        paragraphs: [
          "CTOs, VPs of Engineering, and Distinguished Engineers spot a scripted BANT interrogation within two minutes. Running down generic discovery slides—'What keeps you up at night?' or 'How big is your engineering org?'—signals that the seller does not understand how production delivery actually breaks.",
          "When you can speak concretely about distributed tracing overhead, CI/CD release gates, model evaluation variance, or undocumented state inside a twenty-year-old core system, the dynamic flips. Discovery stops feeling like a sales filter and turns into an architectural working session built around four questions I rely on early:",
        ],
        bullets: [
          {
            label: "Where staff engineering bandwidth leaks",
            text: "Where are your best principal and staff engineers losing hours this quarter—shipping core roadmap work, babysitting AI-generated pull requests, or acting as human routers on fragile legacy modules?",
          },
          {
            label: "The last cross-team surprise",
            text: "Think about your last unexpected production incident or slipped release. Did the break happen inside a single file, or did it trace back to an undocumented business rule spanning two services?",
          },
          {
            label: "Time to safe first commit",
            text: "When a strong senior engineer joins your toughest revenue-critical repository, how many weeks or months pass before they can ship a change safely without pairing with a ten-year veteran?",
          },
          {
            label: "Why previous pilots stalled",
            text: "On the last tool you evaluated in this space, did momentum slow down over technical proof, Infosec and procurement friction, or a missing executive ROI narrative?",
          },
        ],
      },
      {
        heading: "Why enterprise POVs stall (and how to design exit criteria)",
        paragraphs: [
          "Across 30+ Fortune 1000 enterprise accounts at Datadog and multi-quarter cycles at Appen and Thentia, stalled proof-of-value trials almost always broke on day one rather than day thirty. Handing a customer sandbox credentials for 'thirty days to play around' invites open-ended edge-case exploration while executive urgency evaporates.",
          "Every credible evaluation agrees on measurable exit criteria before a single repo connects or a single agent is instrumented. Comparing weak versus executive-anchored criteria makes the difference obvious:",
        ],
        bullets: [
          {
            label: "Weak POV criteria",
            text: "No named target system, success defined loosely as 'engineering team likes the UX,' Infosec security questionnaires deferred until after technical sign-off, and no scheduled executive readout.",
          },
          {
            label: "Executive-anchored exit criteria",
            text: "One scoped repository or workflow, 5 to 10 representative real tickets, a measurable baseline versus target delta (such as hidden-rule catch rate, PR pickup delay, or incident MTTR), security review launched in week 1, and a Day-21 readout booked with the economic buyer upfront.",
          },
        ],
      },
      {
        heading: "MEDDPICC as an engineering alignment tool, not CRM theater",
        paragraphs: [
          "Engineers often roll their eyes at sales frameworks because too many reps treat MEDDIC or MEDDPICC as administrative hygiene for Friday forecast calls. In complex software deals, it is actually the simplest checklist to protect an engineering leader from wasting six weeks of their team's time.",
          "Metrics verify whether solving the problem shifts a number the board tracks (delivery predictability, AI coding adoption ROI, reliability, or modernization timeline). Champion testing validates that a VP or architect can articulate that value internally when you are not in the room. And starting Paper Process—vendor security, architecture review, and DPA redlines—in parallel with technical validation guarantees a proven win does not die in procurement backlog.",
        ],
        callout: {
          title: "Respecting the room",
          body: "Nothing builds faster long-term trust with a skeptical VP of Engineering than looking at their stack honestly and saying, 'Your codebase isn't complex enough yet to justify buying us right now—here is what I'd fix natively first.'",
        },
      },
      {
        heading: "Bridging line-level truth and boardroom economics",
        paragraphs: [
          "At CoreStory, that intersection between architectural accuracy and commercial rigor is the entire job. Engineering leaders do not want hype about autonomous software teams; they want line-verified visibility into how their systems actually work and a grounded business case their CFO will sign.",
          "Earn technical trust first, anchor every test to an executive metric, and never waste a builder's calendar. Everything else follows from those habits.",
        ],
      },
    ],
  },
  {
    slug: "instrumenting-a-personal-site-like-production",
    title: "Instrumenting a Personal Portfolio Like Production: CoreStory v3, Datadog RUM, and 100/100 Lighthouse",
    subtitle:
      "The real bugs, security header collisions, and observability wiring behind running a personal site on Next.js 16, Cloudflare, Datadog, WebMCP, and a local code-intelligence graph.",
    description:
      "Inside ryanjrichards.io: real fixes from deploying Next.js 16 App Router with Datadog RUM, CI source maps, strict CSP/HSTS headers, bundled OG fonts, WebMCP, and CoreStory v3.",
    publishedAt: "2026-12-02T10:00:00-05:00",
    updatedAt: "2026-12-14T13:15:00-05:00",
    readingTime: "5 min read",
    tags: ["CoreStory", "Datadog", "Web Performance"],
    sections: [
      {
        heading: "Sell the discipline by practicing it",
        paragraphs: [
          "If you spend your days talking with CTOs and VPs of Engineering about codebase intelligence, observability, and cloud reliability, your own site shouldn't be an unmonitored static brochure. I treat ryanjrichards.io as a small production workload—not because a portfolio needs enterprise scale, but because debugging real CI, telemetry, and security constraints sharpens engineering judgment.",
          "The stack is built on Next.js 16.5 (App Router + Turbopack), React 19, TypeScript, and Tailwind CSS v4, packaged into a self-hosted Node 22 Alpine container running behind a Synology Reverse Proxy and Cloudflare. Every push to main runs GitHub Actions checks (ESLint, tsc --noEmit, and production build) before a self-hosted runner deploys the verified commit SHA.",
        ],
      },
      {
        heading: "Full-stack Datadog telemetry without hurting Core Web Vitals",
        paragraphs: [
          "Observability on a fast personal site creates a classic trade-off: load heavy SDKs eagerly on the main thread and Total Blocking Time suffers; skip instrumentation and you fly blind on real-user performance, 404s, and outbound conversion attribution.",
          "To keep 100/100 mobile and desktop Performance scores intact, Datadog Browser RUM v7 and Browser Logs initialize asynchronously via requestIdleCallback with mask-user-input privacy enabled. Structured actions tag resume clicks, calendar booking links, and form submissions, while landing UTM parameters persist as session context so LinkedIn and search campaigns tie cleanly back to real engagement.",
          "On deployments, GitHub Actions uploads Next.js browser source maps tagged directly to the commit SHA so production stack traces de-obfuscate accurately inside Datadog—and the Dockerfile strips every .map file immediately afterward so source maps never ship in the runtime image:",
        ],
        codeBlock: {
          label: "Dockerfile — build & strip public source maps after CI upload",
          code: 'RUN npm run build && find .next/static -name "*.map" -type f -delete && npm prune --omit=dev',
        },
      },
      {
        heading: "Five real bugs I hit chasing 100×4 Lighthouse and 3/3 Agentic Browsing",
        paragraphs: [
          "Getting strict security policies, real-user telemetry, theme controls, social previews, and WebMCP tools to coexist without regressions uncovered several non-obvious production bugs:",
        ],
        bullets: [
          {
            label: "Duplicate HSTS policies across Cloudflare and Synology",
            text: "Security scans flagged conflicting Strict-Transport-Security headers: Cloudflare emitted a 1-year preload policy while Synology Reverse Proxy silently appended a second 6-month (15768000) header. Disabling proxy-level HSTS restored one canonical header end-to-end.",
          },
          {
            label: "CSP blocking Datadog RUM's bare intake domain",
            text: "Allowlisting https://*.browser-intake-datadoghq.com in Content-Security-Policy still triggered runtime console rejections because the bare host https://browser-intake-datadoghq.com wasn't matched by the wildcard until explicitly added to connect-src.",
          },
          {
            label: "Dark-mode toggle locked by duplicate color-scheme metadata",
            text: "A manual <meta name=\"color-scheme\"> element conflicted with Next.js viewport metadata and trapped OS-dark browsers in forced dark styles. Consolidating it into export const viewport: Viewport = { colorScheme: \"light dark\" } resolved both theme switching and Lighthouse checks.",
          },
          {
            label: "OG image CORP rules and silent Satori font fallbacks",
            text: "Adding Cross-Origin-Resource-Policy: same-origin under /writing(.*) accidentally covered /writing/[slug]/opengraph-image routes, risking blocked social embeds. At the same time, next/og silently ignored fontWeight: 700 (falling back to Noto Sans Regular 400) until @fontsource/newsreader and @fontsource/geist .woff files were explicitly bundled.",
          },
          {
            label: "WebMCP form styling under LightningCSS",
            text: "CSS pseudo-classes like :tool-form-active triggered build-time parser warnings in Tailwind v4's LightningCSS pipeline. Wiring WebMCP toolactivated and toolcancel events to a data-tool-active attribute eliminated warnings while preserving human review before form submission.",
          },
        ],
      },
      {
        heading: "Indexing the repo into CoreStory v3 and building for AI agents",
        paragraphs: [
          "Engineering workflows on this repo also run directly against a local CoreStory v3 knowledge graph—covering 48 files, 6 mapped capabilities, 23 feature findings, 304 extracted business rules, 647 symbols, and 299 call resolutions—served to coding agents over stdio MCP. Having line-cited invariants keeps cross-file changes (like adding routes across sitemap, CSP, architecture docs, and WebMCP search) deterministic.",
          "The public web surface follows the same agent-first principle: Schema.org JSON-LD graphs (ProfilePage, FAQPage, Article, BreadcrumbList) backed by verifiable Credly and Hugging Face credential IDs, /llms.txt and /llms-full.txt, per-article /md endpoints, an RSS /feed.xml, RFC 9116 /.well-known/security.txt, and both declarative and imperative WebMCP tools (get_profile_summary, search_writing, list_certifications, and send-contact-message).",
        ],
      },
      {
        heading: "Proof beats slides",
        paragraphs: [
          "Every technical claim here is verifiable in production with curl, Chrome DevTools, or PageSpeed Insights.",
        ],
        callout: {
          title: "Verify it live",
          body: "Inspect the system topology, header posture, telemetry wiring, and latest CoreStory metrics on the live /architecture page—or append /md to any essay URL to read the structured Markdown feed built for coding and research agents.",
        },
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

/** Counts total words in a WritingPost for accurate Schema.org wordCount metadata. */
export function getPostWordCount(post: WritingPost): number {
  const chunks: string[] = [post.title, post.subtitle];

  for (const section of post.sections) {
    chunks.push(section.heading, ...section.paragraphs);
    if (section.bullets) {
      for (const bullet of section.bullets) {
        if (bullet.label) chunks.push(bullet.label);
        chunks.push(bullet.text);
      }
    }
    if (section.callout) {
      chunks.push(section.callout.title, section.callout.body);
    }
    if (section.closingParagraphs) {
      chunks.push(...section.closingParagraphs);
    }
  }

  return chunks
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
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
    if (section.bullets?.length) {
      lines.push("");
      for (const bullet of section.bullets) {
        lines.push(bullet.label ? `- **${bullet.label}:** ${bullet.text}` : `- ${bullet.text}`);
      }
    }
    if (section.codeBlock) {
      if (section.codeBlock.label) {
        lines.push("", `**${section.codeBlock.label}:**`);
      }
      lines.push("", "```", section.codeBlock.code, "```");
    }
    if (section.callout) {
      lines.push("", `> **${section.callout.title}:** ${section.callout.body}`);
    }
    if (section.closingParagraphs?.length) {
      for (const paragraph of section.closingParagraphs) {
        lines.push("", paragraph);
      }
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
