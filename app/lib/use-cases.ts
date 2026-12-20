export type EngagementScenario = {
  /** Anchor on /use-cases, e.g. /use-cases#legacy-modernization. */
  id: string;
  context: string;
  title: string;
  /** Problem → Approach → Outcome, kept anonymous: no customer is named. */
  problem: string;
  approach: string;
  outcome: { headline: string; detail: string };
  articleLabel: string;
  articleUrl: string;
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
    },
    articleLabel: "Why AI modernization stalls on legacy code",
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
      detail: "40–74% cross-file rule accuracy (vs. 4–36% alone) and less review rework.",
    },
    articleLabel: "How CoreStory improves coding agent benchmarks",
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
    },
    articleLabel: "Transforming tech due diligence",
    articleUrl:
      "https://corestory.ai/post/transforming-tech-due-diligence?utm_source=ryanjrichards.io&utm_medium=referral",
    relatedPost: {
      slug: "senior-se-to-enterprise-ae-discovery",
      anchor: "how I scope a 21-day proof of value",
    },
  },
];

