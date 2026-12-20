import { uniqueSlugs } from "./anchors";

export type WritingBullet = {
  label?: string;
  text: string;
};

export type WritingSection = {
  heading: string;
  /** Pins the section's #id; otherwise it comes from the heading. Set this before renaming a heading. */
  anchor?: string;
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
    slug: "corestory-playbooks-privacy-rules-to-tests",
    title: "Running CoreStory's Playbooks on My Own Site: Privacy Rules In, Tests That Catch Regressions Out",
    subtitle: "I pointed CoreStory's business-rules-extraction and generate-tests playbooks at this site's consent and telemetry code. Here's what it found, what I had to check by hand, and how I proved the new tests actually work.",
    description: "A worked example on a public repo: CoreStory's local playbooks inventory 15 privacy rules from source, flag 7 that lacked tests, and drive 13 new tests that caught 5 of 5 deliberately broken rules.",
    publishedAt: "2026-12-20T19:00:00-05:00",
    updatedAt: "2026-12-20T19:00:00-05:00",
    readingTime: "6 min read",
    tags: [
      "CoreStory",
      "Testing",
      "Privacy"
    ],
    sections: [
      {
        heading: "Why my own repo",
        paragraphs: [
          "When I tell an engineering leader that CoreStory can pull the business rules out of their code, the fair response is: show me. Customer code is private, so I ran the same workflow on the one codebase I can show anyone: this site, which is public on GitHub.",
          "I picked the part of the site where a silent mistake would matter most: privacy. Visitors in the EU, EEA, UK and Switzerland are asked before analytics load, a visitor who sends the contact form is identified in Datadog only with consent, and the message itself is never supposed to reach Datadog. Those rules live across a consent library, a Datadog loader component, an API route, and the contact form. Some had tests, some didn't, and nobody had written them down as a list.",
          "I used the CoreStory CLI (0.1.0-alpha.1) and two of its local playbooks, business-rules-extraction and generate-tests, with Claude Code as the agent driving them. Every number below comes from the log I kept during the run."
        ]
      },
      {
        heading: "Step 0: a fresh snapshot, and a false positive",
        paragraphs: [
          "The first ingest hit a snag worth sharing. One file kept failing with an Azure content-filter error labelled Jailbreak. The file was app/lib/map-data.json: 74 KB of generated SVG path coordinates for the maps on my About page. To the filter, a wall of numbers looked like an attack. It holds no logic, so I excluded it in .git/info/exclude, which CoreStory honors and which never leaves my machine, and ingested again.",
          "The clean snapshot held 146 files and 1,079 extracted rules, each tied to the lines that evidence it. That exclusion turned out to be the right instinct for a second reason, which I'll come back to."
        ]
      },
      {
        heading: "Step 1: extracting the rules",
        paragraphs: [
          "The business-rules-extraction playbook starts with semantic search over the graph, then pulls every rule evidenced in the files that matter. Four searches (consent gating; identity and expiry; the honeypot and what never reaches Datadog; campaign tags and CSP reports) led to four files, and a rules_for lookup on each returned 57 rules.",
          "One detail made the next step much faster: the graph extracts rules from tests as well as from source. A rule from DatadogRum.tsx and a matching rule from contact.spec.ts sit side by side, so the gaps show up before you run anything.",
          "The playbook doesn't let you stop at the graph's word. It requires reading the source around every candidate rule, and classifying each as confirmed, corrected, declared but not enforced, or uncertain. After reading all of it, the inventory came to 15 rules:"
        ],
        bullets: [
          {
            label: "6 fully tested",
            text: "The consent-region check (32 countries, with a time-zone fallback when Cloudflare can't place the visitor), SHA-256 visitor IDs, the 90-day identity expiry, forgetting the visitor on opt-out, campaign tags limited to the landing page, and the CSP report endpoint."
          },
          {
            label: "3 partly tested",
            text: "Clearing stale Datadog data for a visitor who declined earlier, the consent gate on every Datadog entry point, and the exact limits on a visitor identity."
          },
          {
            label: "4 untested",
            text: "Looking up the visitor's region once per visit rather than on every page, /api/geo never being cached, a consent choice still applying when browser storage is blocked, and the contact form's honeypot."
          },
          {
            label: "1 declared, not enforced",
            text: "\"The message text is never sent to Datadog\" is true by construction: the form only passes name, email and status. But no check rejects it and no test watched for it, so one careless log line could break it silently."
          },
          {
            label: "1 not verifiable from the repo",
            text: "Session Replay masks typed input in the init settings, but settings published in Datadog's Remote Configuration override those. The effective value lives in Datadog, so a person has to check it there."
          }
        ]
      },
      {
        heading: "Step 2: generating tests for the gaps",
        paragraphs: [
          "The generate-tests playbook takes that inventory, proposes a test set, and writes tests that follow the repo's own conventions. Here that meant Vitest for pure functions and the API route, and Playwright fixtures that block Datadog and Formspree so no test ever sends real data.",
          "It produced 13 tests: 9 unit tests (country normalization and no-store headers on /api/geo, consent with blocked storage, identity limits at exactly 200 and 254 characters) and 4 browser tests run on desktop and mobile. My favorite is the data-minimization check: it records every event the page hands to Datadog during a real form send, confirms the recorder saw the send, and asserts the message text appears nowhere."
        ],
        codeBlock: {
          label: "tests/e2e/privacy.spec.ts: the message never reaches Datadog",
          code: "const events = await datadogEvents(page);\n// The recorder saw the send, so an empty result below is meaningful.\nexpect(events.map((event) => event.type)).toEqual(\n  expect.arrayContaining([\"dd:identify\", \"dd:rum-action\", \"dd:log\"])\n);\nexpect(JSON.stringify(events)).not.toContain(\"budget\");"
        },
        closingParagraphs: [
          "All 13 passed on the first run. That's good news about the code, but it's also exactly when you should be suspicious of a test."
        ]
      },
      {
        heading: "Proving the tests would catch a regression",
        paragraphs: [
          "A test that passes against working code proves little until you've seen it fail against broken code. So I broke five of the rules on purpose in a throwaway build: stopped clearing data for visitors who declined, removed the once-per-visit region cache, added the message text to a log, disabled the honeypot, and made /api/geo cacheable for five minutes.",
          "Each of the five breaks failed the test written for it. Then I restored the code and ran everything: 118 unit tests and 150 browser runs, all green."
        ]
      },
      {
        heading: "What the graph got right, and what I still checked by hand",
        paragraphs: [
          "Every rule I checked against source in this scope said what the code does. Two were incomplete: the /api/geo rule missed that an empty header also counts as no country, and the honeypot rule left out the warning it logs. Neither would have misled a reviewer, but both are why the playbook makes you read the source.",
          "One rule outside this scope was simply wrong, and it's the second reason to exclude generated files. From app/lib/page-dates.json, a build output that records when each page last changed, the graph inferred that each page \"is considered valid until that date\". Generated data invites invented meaning. Keep it out of the snapshot, or treat rules drawn from it as leads.",
          "Two things stayed outside what any test here can prove: the consent check on errors reported from error pages, and the Session Replay privacy level set in Datadog. I left both as named gaps rather than pretend."
        ]
      },
      {
        heading: "Try it on your own repo",
        paragraphs: [
          "The pattern carries over to any codebase where rules sit across several files: pick a bounded domain where a silent regression would hurt, extract the rules with their source lines, read the source behind each one, test the gaps, and break the rules on purpose to see the tests fail. The new tests are in tests/unit/privacy.test.ts and tests/e2e/privacy.spec.ts in this site's public repo, if you want to read them before trying it."
        ]
      }
    ]
  },
  {
    slug: "enterprise-ai-coding-agents-context-wall",
    title: "Why Enterprise AI Coding Agents Hit a Context Wall (and How MCP Changes the Economics)",
    subtitle:
      "Most engineering teams I talk to can already generate code fast with AI. Where they're getting stuck is code review and the business rules buried across old repos.",
    description:
      "What I keep hearing from CTOs and VPs of Engineering about AI coding pilots stalling in review, backed by Harvard/Jellyfish and LinearB data plus CoreStory's V3 MCP benchmark (4%–36% to 40%–74%).",
    publishedAt: "2026-12-14T10:00:00-05:00",
    updatedAt: "2026-12-15T22:30:00-05:00",
    readingTime: "5 min read",
    tags: ["Code Intelligence", "MCP", "Enterprise AI"],
    sections: [
      {
        heading: "More PRs, same delivery speed",
        paragraphs: [
          "Almost every VP of Engineering or CTO I talk to at large regulated enterprises tells me the same thing. Their teams already have Copilot, Cursor, or Claude Code writing syntax quickly. Six months in, though, shipped feature velocity has barely moved.",
          "Two studies match what I keep hearing on calls. In a Harvard working paper (Artificial Intelligence in the Firm: Bottlenecks in Software Production), Fiona Chen and James Stratton analyzed Jellyfish data across hundreds of companies adopting AI coding tools. Once teams turned on coding agents, developers wrote roughly 30% more lines of code and opened 23% more pull requests, yet finished Jira issues stayed flat because PR review time jumped 49%.",
          "LinearB found the same bottleneck across 8.1 million pull requests. At the 75th percentile, AI-generated PRs waited up to 5.3x longer just for someone to start reviewing them (17.6 hours versus 3.4 hours for human code), and only 32.7% merged within 30 days compared with 84.4% for human PRs. Generating diffs got cheap, while verifying that a change won't break another part of the system became the real tax on senior engineers.",
        ],
      },
      {
        heading: "Where grep and big context windows fall apart",
        paragraphs: [
          "Most teams respond by buying larger context windows or wiring vector RAG onto the repository. Semantic search works well on documentation or small projects with matching keywords. A 15-year-old enterprise application behaves differently. Critical rules live in call chains, batch jobs, middleware short-circuits, and one-off patches left behind by past incidents.",
          "Take a routine billing change, like adjusting a regional fee or eligibility check. An agent greps for fee calculation, finds PaymentService.calculateFee(), updates the math, and gets the unit tests passing. What grep misses is a nightly reconciliation job in a separate repo that still depends on the old rounding behavior, or an API gateway check upstream that skips that function for grandfathered accounts.",
          "Dumping 200k or 1M tokens of raw files into every prompt drags out sessions and wastes tokens re-reading directories every morning, and models still lose details buried in the middle of the window. In practice, plain grep and vector RAG work fine on greenfield repos, isolated frontend work, or small services where all the logic sits in one directory. They fall short on legacy COBOL, Java, or .NET monoliths and multi-service flows where the real constraint lives three modules away from the file being edited.",
        ],
      },
      {
        heading: "The hidden-rule problem we tested in CoreStory V3",
        paragraphs: [
          "Public coding benchmarks like SWE-bench hide this problem because open-source GitHub issues usually name the right module and carry much less historical baggage. Enterprise Jira tickets are messier. Nobody spells out a 12-year-old business invariant in the ticket description because the team assumes everyone already knows it.",
          "When we built CoreStory's V3 benchmark, we tested that exact gap. We ran frontier coding agents from OpenAI and Anthropic on realistic change tickets inside legacy COBOL, Java, and Python repos up to 250,000+ lines. Each ticket intentionally omitted an important business rule enforced elsewhere in the codebase.",
          "Using standard file inspection tools on their own, frontier models caught or honored the missing rule 4% to 36% of the time. Their code compiled and passed local tests, yet violated a constraint enforced in another module. When we gave those exact same models and tickets access to CoreStory V3's knowledge graph over Model Context Protocol (MCP), accuracy rose to 40% to 74%.",
        ],
      },
      {
        heading: "Why persistent MCP context changes the math",
        paragraphs: [
          "You can avoid having every developer and coding agent re-explore the codebase from scratch at the start of every session. Parsing the repository once produces a persistent graph of capabilities, call chains, symbols, and business rules linked directly to exact file and line numbers.",
          "Serving that graph over MCP lets Claude Code, Cursor, GitHub Copilot, and Codex query the same system map before editing a file. Agents check which rules govern a workflow and which callers could break, and human reviewers get line-level citations they can verify in seconds. Catching regressions before a PR even opens gives senior engineers hours of their week back.",
        ],
      },
      {
        heading: "Four checks to run on your AI coding pilot this week",
        paragraphs: [
          "Before buying more AI coding seats, check four numbers in your own engineering data:",
        ],
        bullets: [
          {
            text: "Split out AI-assisted PRs from human PRs over the last 30 days. If your merge rate drops near LinearB's 32.7% vs. 84.4% spread, reviewers don't trust what agents are opening.",
          },
          {
            text: "Check how much time staff engineers spend waiting on or untangling sprawling AI diffs compared with shipping roadmap work.",
          },
          {
            text: "Read five real agent session transcripts. When most tool calls go to grepping directories and guessing call chains, the bottleneck is missing system context.",
          },
          {
            text: "Require coding agents to cite cross-module rules and downstream callers with file and line numbers before writing a patch.",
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
    updatedAt: "2026-12-15T22:30:00-05:00",
    readingTime: "4 min read",
    tags: ["Enterprise Sales", "MEDDPICC", "Engineering Leadership"],
    sections: [
      {
        heading: "The hardest part of moving from SE to AE",
        paragraphs: [
          "When I started writing SQL and PowerShell integrations at Lakeside Software in 2018 (and later as a TAM, Sales Engineer at Thentia, Solutions Architect at Appen, and Senior Enterprise SE at Datadog), the finish line was straightforward. Learn the customer's architecture and prove the technology works.",
          "Taking the Enterprise AE seat at CoreStory forced me to break my favorite habit. When a technical question comes up, an SE's instinct is to jump straight into solving it. As an AE, proving the product works is the easy half. You also have to help a leadership team decide whether the problem matters enough to beat other Q3 priorities, and find out who owns the risk if nothing changes.",
          "My engineering background still helps a lot here, provided I use it to get technical champions and budget owners to an honest answer faster.",
        ],
      },
      {
        heading: "Earning respect in the first ten minutes",
        paragraphs: [
          "CTOs and VPs of Engineering spot a generic BANT script in thirty seconds. Opening a call with 'So, what keeps you up at night?' tells an engineering leader you don't know how production software actually breaks.",
          "Once you've written integrations and debugged distributed tracing pipelines yourself, the conversation shifts immediately. On most first calls, I try to turn the opening ten minutes into a working session around four concrete questions:",
        ],
        bullets: [
          {
            text: "Where are your principal and staff engineers spending most of their week right now: core roadmap projects, reviewing sprawling AI-generated PRs, or answering Slack questions about old systems nobody else understands?",
          },
          {
            text: "Think about the last outage or slipped release that caught everyone off guard. Was it a local bug in one file, or an undocumented business rule sitting two services away?",
          },
          {
            text: "When you hire a strong senior engineer into your hardest revenue-critical repo, how many months does it take before they can ship a change without pairing with a ten-year vet?",
          },
          {
            text: "Think back to the last tool you piloted. If it slowed down, did it stall on technical proof, Infosec and procurement, or getting ROI sign-off?",
          },
        ],
      },
      {
        heading: "Why enterprise POVs drag out (and how I scope them)",
        paragraphs: [
          "Working across 30+ enterprise accounts at Datadog and six- and seven-figure deals at Appen and Thentia, I saw stalled trials almost always break in week one. Handing a team sandbox credentials for 30 days to poke around invites side quests on edge cases while executive sponsorship goes cold.",
          "Before connecting a single repository, I ask everyone to agree on what done looks like. That means picking one hard repo and 5–10 real tickets, defining a clear baseline metric (such as hidden rules caught or review turnaround), starting Infosec review in week one, and putting a Day-21 executive readout on the calendar before kickoff.",
        ],
      },
      {
        heading: "Using MEDDPICC so nobody's time gets wasted",
        paragraphs: [
          "Engineers tend to hate sales frameworks because too many reps treat MEDDPICC as paperwork for a Friday forecast call. Used honestly, it protects an engineering team from burning a month on a project that has no path to approval.",
          "Metrics verify that the problem matters to the board. Testing a Champion tells you early whether your technical sponsor can explain the value to their VP when you aren't in the room. Kicking off the Paper Process (security reviews and legal redlines) during the trial keeps a winning technical evaluation from stalling in procurement at quarter-end.",
        ],
        callout: {
          title: "Know when to walk away",
          body: "One of the quickest ways to build real trust with a skeptical VP of Engineering is telling them honestly when their stack is still small enough that they don't need us yet, and sharing what I'd fix natively first.",
        },
      },
      {
        heading: "Connecting code reality to the business case",
        paragraphs: [
          "That bridge between messy codebases and executive math is why I joined CoreStory. Engineering leaders are tired of hype about autonomous developers. They want clear visibility into how their systems behave, paired with numbers they can put in front of their CFO without hedging.",
          "When you earn technical trust first, lock down concrete test criteria early, and guard engineers' calendars from pointless demos, enterprise deals get much simpler.",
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
      "Inside ryanjrichards.io: the real fixes behind running Next.js 16 App Router with Datadog RUM and dd-trace APM/AppSec, CI source maps, CSP/HSTS headers, bundled OG fonts, WebMCP, and CoreStory v3.",
    publishedAt: "2026-12-02T10:00:00-05:00",
    updatedAt: "2026-12-15T22:30:00-05:00",
    readingTime: "4 min read",
    tags: ["CoreStory", "Datadog", "Web Performance"],
    sections: [
      {
        heading: "Running what I talk about",
        paragraphs: [
          "If I spend my week talking to CTOs and VPs of Engineering about code intelligence and observability, I'd rather run that stack myself than throw up a static template. Treating ryanjrichards.io like a small production service forces me to hit real CI and telemetry problems firsthand.",
          "The site runs on Next.js 16.5 (App Router with Turbopack), React 19, TypeScript, and Tailwind CSS v4 inside a self-hosted Node 22 slim container on my Synology NAS behind Cloudflare. Every push to main runs GitHub Actions checks (ESLint, tsc --noEmit, and next build) before a self-hosted runner rebuilds the container, registers the service via service.datadog.yaml in Datadog Software Catalog, and emits a Deployment Event.",
        ],
      },
      {
        heading: "Wiring Datadog without tanking Core Web Vitals",
        paragraphs: [
          "Full observability on a personal site comes with a direct performance trade-off. Loading a heavy browser SDK on the main thread during initial paint hurts Lighthouse; skipping it leaves you blind to real-user latency or which LinkedIn posts drive traffic.",
          "To hold 100/100 scores across Performance, Accessibility, Best Practices, and SEO on mobile and desktop, Datadog Browser RUM v7 and Browser Logs wait for requestIdleCallback before initializing, with mask-user-input enabled by default. Custom data-rum-action attributes track resume opens and contact submissions while carrying UTM tags across the session, and allowedTracingUrls links browser views directly into server traces via tracecontext and datadog propagation.",
          "On the server side, the Node 22 slim container preloads dd-trace with AppSec/ASM and runtime SCA enabled alongside Next.js OpenTelemetry spans. During CI builds, GitHub Actions uploads Next.js browser source maps tagged to github.sha so Datadog stack traces read cleanly, then the Dockerfile strips every .map file before shipping the runtime container:",
        ],
        codeBlock: {
          label: "Dockerfile: build and strip public source maps after CI upload",
          code: 'RUN npm run build && find .next/static -name "*.map" -type f -delete && npm prune --omit=dev',
        },
      },
      {
        heading: "Five real bugs I hit chasing 100×4 Lighthouse and 3/3 Agentic Browsing",
        paragraphs: [
          "Getting strict security headers, Datadog telemetry, theme switching, social cards, and WebMCP working together surfaced five bugs I never would have caught on localhost:",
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
          "I also keep this repository indexed in a local CoreStory v3 knowledge graph (48 files, 6 capabilities, 23 feature findings, 304 extracted rules, 647 symbols, and 299 call resolutions) over stdio MCP. When coding agents modify routes, sitemaps, CSP headers, or search indexes, they query the graph rather than guessing what else might break.",
          "The live site exposes a similar structure for outside crawlers and browser agents: Schema.org JSON-LD backed by verified Credly and Hugging Face IDs, /llms.txt and /llms-full.txt, per-article /md endpoints, /feed.xml, RFC 9116 /.well-known/security.txt, and four WebMCP tools (get_profile_summary, search_writing, list_certifications, and the declarative contact form tool).",
          "You can inspect the full system diagram, header setup, telemetry pipeline, and CoreStory stats live on /architecture, or append /md to any essay URL to read the Markdown endpoint built for agents.",
        ],
      },
    ],
  },
];

/** An article Ryan wrote or co-wrote that is published on another site. */
export type ExternalArticle = {
  title: string;
  url: string;
  publisher: string;
  /** Noon Eastern, so the day never shifts when formatted. */
  publishedAt: string;
  /** Credited co-authors, each linked to a public profile. */
  coAuthors: CoAuthor[];
  /** Papers that cite the article, each checked against its reference list. */
  citedBy?: Citation[];
};

/** A co-author as credited on the article, with their profile for readers and for JSON-LD sameAs. */
export type CoAuthor = { name: string; url: string };

/** A paper that cites one of the external articles. */
export type Citation = {
  title: string;
  /** Short author credit, e.g. "Shi et al." */
  authors: string;
  /** Where it appeared, e.g. "arXiv". */
  venue: string;
  url: string;
  publishedAt: string;
};

/** Bylined articles on other sites, newest first. The publishers credit him as "Ryan Richards". */
export const externalWriting: ExternalArticle[] = [
  {
    title: "Enhancing Retrieval-Augmented Generation (RAG) Systems with Human-in-the-Loop Optimization",
    url: "https://www.appen.com/blog/appen-advantage-in-rag-optimization",
    publisher: "Appen",
    publishedAt: "2024-06-06T12:00:00-04:00",
    coAuthors: [{ name: "Shambhavi Srivastava", url: "https://www.linkedin.com/in/shambhavisrivastava/" }],
  },
  {
    title: "Understanding LLM Context Windows: Implications and Considerations for AI Applications",
    url: "https://www.appen.com/blog/understanding-large-language-models-context-windows",
    publisher: "Appen",
    publishedAt: "2024-04-11T12:00:00-04:00",
    coAuthors: [{ name: "Cal Wilmott", url: "https://www.linkedin.com/in/callaghan-wilmott-320581a7/" }],
    citedBy: [
      {
        // Cited as "Richards and Wilmott (2024)" to define an LLM's context window.
        title: "Harnessing Large Language Models for Seed Generation in Greybox Fuzzing",
        authors: "Shi et al.",
        venue: "arXiv",
        url: "https://arxiv.org/abs/2411.18143",
        publishedAt: "2024-11-27T12:00:00-05:00",
      },
    ],
  },
  {
    title: "NVIDIA GTC 2024 Event Recap",
    url: "https://www.appen.com/blog/nvidia-gtc-event-recap",
    publisher: "Appen",
    publishedAt: "2024-03-28T12:00:00-04:00",
    coAuthors: [{ name: "Shambhavi Srivastava", url: "https://www.linkedin.com/in/shambhavisrivastava/" }],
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

/** The #id of each section of a post, in order. */
export function sectionIds(post: WritingPost): string[] {
  const generated = uniqueSlugs(post.sections.map((section) => section.heading));
  return post.sections.map((section, i) => section.anchor ?? generated[i]);
}
