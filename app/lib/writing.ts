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
      "Most engineering teams I talk to can already generate code fast with AI. Where they're getting stuck is code review and the business rules buried across old repos.",
    description:
      "What I keep hearing from CTOs and VPs of Engineering about AI coding pilots stalling in review, backed by Harvard/Jellyfish and LinearB data plus CoreStory's V3 MCP benchmark (4–36% to 40–74%).",
    publishedAt: "2026-12-14T10:00:00-05:00",
    updatedAt: "2026-12-14T15:30:00-05:00",
    readingTime: "5 min read",
    tags: ["Code Intelligence", "MCP", "Enterprise AI"],
    sections: [
      {
        heading: "More PRs, same delivery speed",
        paragraphs: [
          "Almost every VP of Engineering or CTO I talk to in banking, insurance, healthcare, telecom, or logistics tells me the same thing. Their teams already have Copilot, Cursor, or Claude Code writing clean syntax fast. The awkward part comes six months in, when engineering leaders look at shipped features and notice delivery barely budged.",
          "Two studies back up what I've been hearing on calls. In a Harvard working paper (Artificial Intelligence in the Firm: Bottlenecks in Software Production), Fiona Chen and James Stratton looked at Jellyfish data across hundreds of companies adopting AI coding tools. When teams turned on coding agents, developers wrote roughly 30% more lines of code and opened 23% more pull requests, yet finished Jira issues stayed flat because PR review time jumped 49%.",
          "LinearB saw the exact same bottleneck across 8.1 million pull requests. AI-generated PRs waited up to 5.3x longer for someone to start reviewing them at the 75th percentile (17.6 hours versus 3.4 hours for human code), and only 32.7% merged within 30 days compared with 84.4% for human PRs. Writing diffs got cheap. Checking whether a diff breaks something else in the system got expensive.",
        ],
      },
      {
        heading: "Where grep and big context windows fall apart",
        paragraphs: [
          "The first reaction I usually see is buying bigger context windows or bolting vector RAG onto the repo. That helps on small projects, because semantic search is decent at finding files with matching keywords. A 15-year-old enterprise system doesn't work like a stack of docs, though. Its behavior lives across call chains, middleware short-circuits, batch jobs, and quiet rules added over years of incident fixes.",
          "Picture a routine billing ticket to adjust a regional fee or eligibility rule. An agent greps for fee calculation, finds PaymentService.calculateFee(), changes the math, and writes passing unit tests. Everything looks fine in the PR. What grep missed is the nightly reconciliation job in another repo expecting the old rounding rule, an upstream API gateway check that bypasses the function for grandfathered accounts, and a compliance check downstream before database commit.",
          "Stuffing 200k or 1M tokens of raw files into a prompt slows sessions down, burns tokens re-reading directories every morning, and runs into the lost-in-the-middle problem. I always tell buyers to be realistic about where plain search is enough versus where it starts breaking:",
        ],
        bullets: [
          {
            label: "Where grep and vector RAG work fine",
            text: "Small greenfield repos, isolated frontend components, localized bug fixes, test scaffolding, and clean services where all the logic sits in one folder.",
          },
          {
            label: "Where they hit a wall",
            text: "Large monoliths, legacy COBOL, Java, or .NET estates, multi-service workflows, and tickets where the real constraint lives three modules away from the file you're editing.",
          },
        ],
      },
      {
        heading: "The hidden-rule problem we tested in CoreStory V3",
        paragraphs: [
          "Standard coding benchmarks like SWE-bench hide this because open-source GitHub issues usually point straight to the right module and carry less historical baggage. Enterprise Jira tickets are messier. Nobody puts every 12-year-old business invariant in the ticket description because engineers assume everyone already knows.",
          "When we built CoreStory's V3 benchmark, we wanted to test that exact gap. We ran frontier coding agents from OpenAI and Anthropic against realistic change tickets inside legacy COBOL, Java, and Python repos up to 250,000+ lines. Each ticket intentionally left out an important business rule enforced somewhere else in the codebase.",
          "Working on their own with regular file inspection tools, frontier models caught or fixed the missing rule 4% to 36% of the time. They weren't making syntax mistakes; they wrote clean code that broke a rule living elsewhere. When we gave those exact same models and tickets access to CoreStory V3's knowledge graph over Model Context Protocol (MCP), accuracy jumped to 40% to 74%.",
        ],
      },
      {
        heading: "Why persistent MCP context changes the math",
        paragraphs: [
          "Instead of making every developer and every coding agent re-explore the codebase from scratch at the start of every session, you parse the repo once into a living graph of capabilities, call chains, symbols, and business rules cited directly to exact line numbers.",
          "Serving that graph over MCP means Claude Code, Cursor, GitHub Copilot, and Codex query the same picture of the system before touching a file. Agents check which rules apply to a workflow and which callers might break, while human reviewers get line-level citations they can verify in seconds instead of hunting through five modules.",
        ],
        callout: {
          title: "Bottom line",
          body: "The real win isn't saving a few cents on input tokens. It's giving your senior engineers their week back by catching quiet regressions before a pull request ever opens.",
        },
      },
      {
        heading: "Four checks to run on your AI coding pilot this week",
        paragraphs: [
          "Before rolling out more AI coding licenses, look at four numbers in your own engineering data:",
        ],
        bullets: [
          {
            label: "AI PR merge rate vs. your team baseline",
            text: "Split out AI-assisted PRs from human PRs over the last 30 days. A drop close to LinearB's 32.7% vs. 84.4% spread means reviewers don't trust what agents are shipping.",
          },
          {
            label: "Time stuck waiting for review",
            text: "Check whether your staff engineers are stalling roadmap projects because reviewing sprawling AI diffs takes twice as long as expected.",
          },
          {
            label: "How many turns agents spend searching vs. editing",
            text: "Read through a few real agent transcripts. If most tool calls go to grepping directories and guessing call chains, you have a context bottleneck.",
          },
          {
            label: "Rule checks before diffs",
            text: "Require your coding agents to cite the cross-module rules and downstream callers touching a change (with file and line references) before they write a patch.",
          },
        ],
      },
    ],
  },
  {
    slug: "senior-se-to-enterprise-ae-discovery",
    title: "From Senior Enterprise SE to Enterprise AE: What Engineering Leaders Actually Want in Discovery",
    subtitle:
      "What I've learned across eight years in applied engineering, pre-sales, Datadog, and CoreStory about turning first calls into real technical working sessions.",
    description:
      "What changed for me moving from Senior Enterprise SE at Datadog to Enterprise AE at CoreStory: first-call discovery questions, scoped POV exit criteria, and using MEDDPICC without sounding scripted.",
    publishedAt: "2026-12-08T10:00:00-05:00",
    updatedAt: "2026-12-14T15:30:00-05:00",
    readingTime: "4 min read",
    tags: ["Enterprise Sales", "MEDDPICC", "Engineering Leadership"],
    sections: [
      {
        heading: "The hardest part of moving from SE to AE",
        paragraphs: [
          "When I started out writing SQL and PowerShell integrations at Lakeside Software back in 2018 — and later as a TAM, Sales Engineer at Thentia, Solutions Architect at Appen, and Senior Enterprise SE at Datadog — my job had a clean finish line. Understand the customer's architecture, fix what's broken, and prove the tech works.",
          "Moving into the Enterprise AE seat at CoreStory forced me to unlearn my favorite reflex. As an SE, your first instinct when a technical question comes up is to jump in and solve it. As an AE, proving a product works is table stakes. You have to help a leadership team figure out if the problem actually matters enough to beat other Q3 priorities, and who owns the risk if nothing changes.",
          "Having an engineering background still gives me a massive edge, as long as I use it to get technical champions and budget owners to the truth faster instead of turning every call into a solo whiteboard demo.",
        ],
      },
      {
        heading: "Earning respect in the first ten minutes",
        paragraphs: [
          "CTOs and VPs of Engineering can smell a generic BANT checklist from a mile away. Opening a call with 'So, what keeps you up at night?' tells an engineering leader immediately that you don't know how production software actually breaks.",
          "When you've built integrations, debugged distributed tracing pipelines, and worked through ugly enterprise migrations yourself, the conversation feels completely different. Instead of an interrogation, the first ten minutes turn into a peer working session around four questions I ask on almost every early call:",
        ],
        bullets: [
          {
            label: "Where your best engineers are losing time",
            text: "Where are your principal and staff engineers spending most of their week right now: shipping core roadmap work, reviewing messy AI-generated PRs, or answering Slack questions about old systems nobody else understands?",
          },
          {
            label: "Your last ugly release surprise",
            text: "Think about the last outage or slipped release that caught everyone off guard. Was it a local bug in one file, or an undocumented business rule sitting two services away that someone tripped over?",
          },
          {
            label: "How long new hires take to ship safely",
            text: "When you hire a strong senior engineer into your hardest revenue-critical repo, how many months does it take before they can push a change without pairing with a ten-year vet?",
          },
          {
            label: "What stalled past evaluations",
            text: "Think back to the last tool you piloted here. If it slowed down, did it get stuck on technical proof, Infosec and procurement, or proving the ROI upstairs?",
          },
        ],
      },
      {
        heading: "Why enterprise POVs drag out (and how I scope them)",
        paragraphs: [
          "Working across 30+ Fortune 1000 accounts at Datadog and six- and seven-figure deals at Appen and Thentia, I noticed stalled trials almost always broke in week one. Giving a team sandbox credentials for 30 days to poke around leads to endless tinkering on edge cases while executive sponsorship cools off.",
          "If a proof-of-value is going to convert into a real deployment, everyone has to agree on what 'done' looks like before connecting a single repo. The difference between a drifting pilot and a clean one comes down to five basics:",
        ],
        bullets: [
          {
            label: "How pilots drift",
            text: "No specific repo or workflow picked upfront, success measured by 'engineers like the UI,' Infosec pushed off until the end of the trial, and no executive review on the calendar.",
          },
          {
            label: "How I run a tight POV",
            text: "Pick one tough repo and 5 to 10 real tickets, measure a clear baseline against a target (like hidden rules caught or review turnaround), start Infosec review in week one, and put a Day-21 executive readout on the calendar before kicking off.",
          },
        ],
      },
      {
        heading: "Using MEDDPICC so nobody's time gets wasted",
        paragraphs: [
          "Engineers usually hate sales methodologies because they've seen too many reps use MEDDPICC to satisfy a Friday forecast call. Used right, it actually protects an engineering team from wasting a month on a project that can't close.",
          "Metrics make sure we're solving something the board cares about. Testing a Champion tells you early whether your technical sponsor can actually explain the value to their VP when you aren't in the room. Starting the Paper Process (security reviews, architecture sign-off, legal redlines) during the trial keeps a winning evaluation from dying in procurement at quarter-end.",
        ],
        callout: {
          title: "Know when to walk away",
          body: "The fastest way I've found to earn long-term trust with a skeptical VP of Engineering is telling them honestly when their stack is still simple enough that they don't need us yet, and pointing them to what I'd fix natively first.",
        },
      },
      {
        heading: "Connecting code reality to the business case",
        paragraphs: [
          "That middle ground between real code and executive math is why I joined CoreStory. Engineering leaders don't want another hype deck about autonomous developers. They want accurate visibility into how their systems actually work, and a clean business case they can stand behind with their CFO.",
          "Earn technical trust first, agree on real test criteria early, and respect engineers' calendars. Everything else in enterprise sales gets simpler when you stick to those three habits.",
        ],
      },
    ],
  },
  {
    slug: "instrumenting-a-personal-site-like-production",
    title: "Instrumenting a Personal Portfolio Like Production: CoreStory v3, Datadog RUM, and 100/100 Lighthouse",
    subtitle:
      "The real bugs, security header clashes, and telemetry wiring I ran into building ryanjrichards.io on Next.js 16, Cloudflare, Datadog, WebMCP, and a local code-intelligence graph.",
    description:
      "Inside ryanjrichards.io: the real fixes behind running Next.js 16 App Router with Datadog RUM, CI source maps, CSP/HSTS headers, bundled OG fonts, WebMCP, and CoreStory v3.",
    publishedAt: "2026-12-02T10:00:00-05:00",
    updatedAt: "2026-12-14T15:30:00-05:00",
    readingTime: "4 min read",
    tags: ["CoreStory", "Datadog", "Web Performance"],
    sections: [
      {
        heading: "Running what I talk about",
        paragraphs: [
          "If I spend my week talking to CTOs and VPs of Engineering about code intelligence and observability, I want to actually run this stuff myself instead of putting up a static template and calling it a day. I treat ryanjrichards.io like a small production service because hunting down real CI, header, and telemetry bugs keeps my hands dirty.",
          "The site runs on Next.js 16.5 (App Router with Turbopack), React 19, TypeScript, and Tailwind CSS v4 inside a self-hosted Node 22 Alpine container on my Synology NAS behind Cloudflare. Every push to main runs GitHub Actions checks (ESLint, tsc --noEmit, and next build) before a self-hosted runner deploys the verified commit.",
        ],
      },
      {
        heading: "Wiring Datadog RUM without tanking Core Web Vitals",
        paragraphs: [
          "Putting full observability on a personal site gives you an immediate performance trade-off. Load a heavy telemetry SDK on the main thread during initial paint and your Lighthouse score drops; skip it and you can't see real-user speed, 404s, or which LinkedIn posts actually drive traffic.",
          "To keep 100/100 scores across Performance, Accessibility, Best Practices, and SEO on both mobile and desktop, Datadog Browser RUM v7 and Browser Logs wait for requestIdleCallback before initializing, with mask-user-input enabled by default. Custom data-rum-action attributes track resume opens, calendar booking clicks, and contact submissions while carrying UTM tags across the session.",
          "During CI builds, GitHub Actions uploads Next.js browser source maps tagged to the commit SHA so Datadog stack traces read cleanly, then the Dockerfile deletes every .map file before shipping the runtime container:",
        ],
        codeBlock: {
          label: "Dockerfile — build & strip public source maps after CI upload",
          code: 'RUN npm run build && find .next/static -name "*.map" -type f -delete && npm prune --omit=dev',
        },
      },
      {
        heading: "Five real bugs I hit chasing 100×4 Lighthouse and 3/3 Agentic Browsing",
        paragraphs: [
          "Getting strict security headers, Datadog telemetry, theme switching, social cards, and WebMCP to play nicely uncovered five headaches I wouldn't have spotted on localhost:",
        ],
        bullets: [
          {
            label: "Duplicate HSTS headers between Cloudflare and Synology",
            text: "Security scanners flagged two competing Strict-Transport-Security headers. Cloudflare was sending a 1-year preload policy while Synology Reverse Proxy quietly added a 6-month (15768000) header behind it. Turning HSTS off at the reverse proxy left one clean header.",
          },
          {
            label: "CSP dropping Datadog's bare intake domain",
            text: "Putting https://*.browser-intake-datadoghq.com in Content-Security-Policy still failed in the browser console because the wildcard didn't match the bare host https://browser-intake-datadoghq.com until I allowed both in connect-src.",
          },
          {
            label: "Dark-mode toggle locked by duplicate color-scheme tags",
            text: "A hardcoded <meta name=\"color-scheme\"> tag fought with Next.js metadata and trapped OS-dark browsers in dark mode even when clicking the toggle. Moving it to export const viewport: Viewport = { colorScheme: \"light dark\" } fixed both theme switching and Lighthouse.",
          },
          {
            label: "OG header collision and Satori ignoring bold weights",
            text: "Setting Cross-Origin-Resource-Policy: same-origin on /writing(.*) accidentally covered /writing/[slug]/opengraph-image too, which can block cross-origin link previews. Worse, next/og quietly ignored fontWeight: 700 and rendered thin Noto Sans 400 until I bundled @fontsource/newsreader and @fontsource/geist .woff files directly.",
          },
          {
            label: "WebMCP form styling breaking LightningCSS",
            text: "Experimental :tool-form-active CSS pseudo-classes threw build warnings in Tailwind v4's LightningCSS pipeline. Listening to WebMCP's toolactivated and toolcancel events and toggling a data-tool-active attribute gave me zero build warnings while still requiring a human click to submit.",
          },
        ],
      },
      {
        heading: "Indexing the repo with CoreStory v3 and prepping for AI agents",
        paragraphs: [
          "I also keep this repository indexed in a local CoreStory v3 knowledge graph (48 files, 6 capabilities, 23 feature findings, 304 extracted rules, 647 symbols, and 299 call resolutions) over stdio MCP. When coding agents make changes across routes, sitemaps, CSP headers, and search indexes, they query the graph rather than guessing what else might break.",
          "The live site mirrors that structure for outside crawlers and browser agents: Schema.org JSON-LD backed by verified Credly and Hugging Face IDs, /llms.txt and /llms-full.txt, per-article /md endpoints, /feed.xml, RFC 9116 /.well-known/security.txt, and four WebMCP tools (get_profile_summary, search_writing, list_certifications, and the declarative contact form tool).",
        ],
      },
      {
        heading: "See everything live",
        paragraphs: [
          "None of this is just a slide. You can check every header, page score, and Markdown endpoint yourself right now.",
        ],
        callout: {
          title: "Verify it yourself",
          body: "Check the full system diagram, header setup, telemetry pipeline, and CoreStory stats at /architecture — or tack /md onto any essay URL to inspect the Markdown version built for agents.",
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
