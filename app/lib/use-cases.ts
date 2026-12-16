export type EngagementScenario = {
  context: string;
  title: string;
  summary: string;
  articleLabel: string;
  articleUrl: string;
  valueHeadline: string;
  valueDetail: string;
};

export const engagementScenarios: EngagementScenario[] = [
  {
    context: "Legacy Modernization",
    title: "Migrating COBOL, Java, or .NET without breaking production",
    summary:
      "Years of compliance patches and billing overrides often live only in production code, long after the original authors moved on. Pulling exact business rules and cross-file dependencies straight from the repo lets teams migrate from verified specs rather than months of SME interviews.",
    articleLabel: "Why AI modernization stalls on legacy code",
    articleUrl:
      "https://corestory.ai/post/the-understanding-gap-why-ai-modernization-still-stalls-on-legacy-code?utm_source=ryanjrichards.io&utm_medium=referral",
    valueHeadline: "De-risked cutovers",
    valueDetail:
      "Verified billing and compliance specs extracted before a migration branch opens.",
  },
  {
    context: "AI Coding at Scale",
    title: "Stopping AI pull requests from choking senior review",
    summary:
      "Copilot, Cursor, and Claude Code generate diffs quickly, yet miss constraints enforced in other services. Grounding agents against a persistent repo graph over MCP catches cross-module regressions before a PR opens, keeping staff engineers on roadmap work.",
    articleLabel: "How CoreStory improves coding agent benchmarks",
    articleUrl:
      "https://corestory.ai/post/how-corestory-improves-benchmark-performance-for-leading-coding-agents?utm_source=ryanjrichards.io&utm_medium=referral",
    valueHeadline: "Faster PR merges",
    valueDetail:
      "40–74% cross-file rule accuracy (vs. 4–36% alone) and less review rework.",
  },
  {
    context: "M&A & Handovers",
    title: "Taking over an unfamiliar 250k+ line codebase",
    summary:
      "After an acquisition or when a principal engineer leaves, core revenue paths can freeze because nobody trusts what a change might affect. Mapping workflows to exact files and line numbers lets incoming teams trace impact and ship safely within weeks.",
    articleLabel: "Transforming tech due diligence",
    articleUrl:
      "https://corestory.ai/post/transforming-tech-due-diligence?utm_source=ryanjrichards.io&utm_medium=referral",
    valueHeadline: "Weeks to safe shipping",
    valueDetail:
      "Line-level workflow traceability across inherited repos from day one.",
  },
];

export const engagementContexts = engagementScenarios.map((scenario) => scenario.context);
