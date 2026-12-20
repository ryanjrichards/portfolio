/**
 * A published number behind an outcome. CoreStory names no customers, so every figure is
 * anonymized and reported by a customer, from a CoreStory benchmark, or measured on this site's
 * own public repo; the card says which.
 */
export type Evidence = {
  /** The headline number, e.g. "~30x". With before, shown as before → figure. */
  figure: string;
  before?: string;
  caption: string;
  kind: "Customer-reported" | "CoreStory benchmark" | "Measured on this site";
  sourceUrl: string;
};

/** Where an evidence link points, by kind. */
export const evidenceSource = (kind: Evidence["kind"]) => (kind === "Measured on this site" ? "GitHub" : "CoreStory");

const REPO = "https://github.com/ryanjrichards/portfolio/blob/main";

const ref = (slug: string) => `https://corestory.ai/post/${slug}?utm_source=ryanjrichards.io&utm_medium=referral`;

export type EngagementScenario = {
  /** Anchor on /use-cases, e.g. /use-cases#legacy-modernization. */
  id: string;
  context: string;
  title: string;
  /** Problem → Approach → Outcome, kept anonymous: no customer is named. */
  problem: string;
  approach: string;
  outcome: { headline: string; detail: string; evidence: Evidence[] };
  /** Link text, read mid-sentence after "Read more: … or", so it starts lowercase. */
  articleLabel: string;
  articleUrl: string;
  /** Who publishes articleUrl, shown after the link. */
  articleSource?: "CoreStory" | "GitHub";
  /** A post on this site that goes deeper, linked with a descriptive phrase. */
  relatedPost: { slug: string; anchor: string };
};

export const engagementScenarios: EngagementScenario[] = [
  {
    id: "legacy-modernization",
    context: "Legacy Modernization",
    title: "Migrating COBOL, Java, or .NET without breaking production",
    problem:
      "Years of compliance patches and billing overrides often live only in production code, long after the original authors moved on.",
    approach:
      "Pull exact business rules and cross-file dependencies straight from the repo, so the team migrates from verified specs rather than months of SME interviews.",
    outcome: {
      headline: "De-risked cutovers",
      detail: "Verified billing and compliance specs extracted before a migration branch opens.",
      evidence: [
        {
          figure: "~30x",
          caption: "return an insurer reported modernizing an 11-million-line COBOL estate with coding agents",
          kind: "Customer-reported",
          sourceUrl: ref("the-understanding-gap-why-ai-modernization-still-stalls-on-legacy-code"),
        },
        {
          figure: "73% less",
          caption: "rework, with validated changes 58% faster, on a legacy Java monolith",
          kind: "CoreStory benchmark",
          sourceUrl: ref("the-understanding-gap-why-ai-modernization-still-stalls-on-legacy-code"),
        },
      ],
    },
    articleLabel: "why AI modernization stalls on legacy code",
    articleUrl:
      "https://corestory.ai/post/the-understanding-gap-why-ai-modernization-still-stalls-on-legacy-code?utm_source=ryanjrichards.io&utm_medium=referral",
    relatedPost: {
      slug: "enterprise-ai-coding-agents-context-wall",
      anchor: "where grep and vector search miss hidden rules in legacy code",
    },
  },
  {
    id: "ai-coding-at-scale",
    context: "AI Coding at Scale",
    title: "Stopping AI pull requests from choking senior review",
    problem:
      "Copilot, Cursor, and Claude Code generate diffs quickly, yet miss constraints enforced in other services, so senior engineers spend their week reviewing.",
    approach:
      "Ground agents against a persistent repo graph over MCP, which catches cross-module regressions before a PR opens.",
    outcome: {
      headline: "Faster PR merges",
      detail: "Agents catch the cross-file rules reviewers would otherwise flag, so less review rework.",
      evidence: [
        {
          before: "4–36%",
          figure: "40–74%",
          caption: "of hidden business rules honored by frontier coding agents, alone → with CoreStory over MCP",
          kind: "CoreStory benchmark",
          sourceUrl: ref("how-corestory-improves-benchmark-performance-for-leading-coding-agents"),
        },
      ],
    },
    articleLabel: "how CoreStory improves coding agent benchmarks",
    articleUrl:
      "https://corestory.ai/post/how-corestory-improves-benchmark-performance-for-leading-coding-agents?utm_source=ryanjrichards.io&utm_medium=referral",
    relatedPost: {
      slug: "enterprise-ai-coding-agents-context-wall",
      anchor: "the MCP benchmark behind those numbers",
    },
  },
  {
    id: "mna-handovers",
    context: "M&A & Handovers",
    title: "Taking over an unfamiliar 250k+ line codebase",
    problem:
      "After an acquisition or when a principal engineer leaves, core revenue paths can freeze because nobody trusts what a change might affect.",
    approach:
      "Map workflows to exact files and line numbers, so the incoming team can trace the impact of a change before making it.",
    outcome: {
      headline: "Weeks to safe shipping",
      detail: "Line-level workflow traceability across inherited repos from day one.",
      evidence: [
        {
          figure: "Up to 50%",
          caption: "less human effort in technical due diligence, as enterprises have reported",
          kind: "Customer-reported",
          sourceUrl: ref("transforming-tech-due-diligence"),
        },
      ],
    },
    articleLabel: "transforming tech due diligence",
    articleUrl:
      "https://corestory.ai/post/transforming-tech-due-diligence?utm_source=ryanjrichards.io&utm_medium=referral",
    relatedPost: {
      slug: "senior-se-to-enterprise-ae-discovery",
      anchor: "how I scope a 21-day proof of value",
    },
  },
  {
    id: "rules-to-tests",
    context: "Business Rules & Testing",
    title: "Finding the rules nobody wrote down, then proving they hold",
    problem:
      "Rules that matter, like who must consent before analytics load, sit across components, API routes and config. Some have tests, some don't, and nobody has the list.",
    approach:
      "Extract each rule with the lines that enforce it, read the source behind it, then write tests for the gaps and break the rules on purpose to prove the tests catch it.",
    outcome: {
      headline: "Every rule accounted for",
      detail: "Run on this site's privacy code with CoreStory's local playbooks: 15 rules inventoried, 13 new tests.",
      evidence: [
        {
          before: "6",
          figure: "13 of 15",
          caption: "privacy rules fully tested, before → after the playbooks; the other two are named gaps",
          kind: "Measured on this site",
          sourceUrl: `${REPO}/tests/e2e/privacy.spec.ts`,
        },
        {
          figure: "5 of 5",
          caption: "deliberately broken rules caught by the new tests",
          kind: "Measured on this site",
          sourceUrl: `${REPO}/tests/unit/privacy.test.ts`,
        },
      ],
    },
    articleLabel: "the new tests",
    articleUrl: `${REPO}/tests/e2e/privacy.spec.ts`,
    articleSource: "GitHub",
    relatedPost: {
      slug: "corestory-playbooks-privacy-rules-to-tests",
      anchor: "how I ran the playbooks on this site, step by step",
    },
  },
];

