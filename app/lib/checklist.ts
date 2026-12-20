/**
 * The one-page MCP evaluation checklist at /mcp-evaluation-checklist: an
 * ungated next step for leaders who aren't ready for a call. Every item comes
 * from a post on this site, which the page links.
 */
export type ChecklistSection = {
  id: string;
  title: string;
  intro: string;
  items: string[];
  source: { slug: string; anchor: string };
};

export const CHECKLIST_TITLE = "MCP Evaluation Checklist for AI Coding Pilots";

export const CHECKLIST_DESCRIPTION =
  "A one-page checklist for engineering leaders evaluating MCP code-context tools: measure the review bottleneck, score the tool, and scope a 21-day proof of value. Free, no sign-up.";

export const checklistSections: ChecklistSection[] = [
  {
    id: "measure",
    title: "1. Measure the bottleneck first",
    intro: "Before buying more AI coding seats, check four numbers in your own engineering data.",
    items: [
      "Split AI-assisted PRs from human PRs over the last 30 days and compare merge rates. A spread near LinearB's 32.7% vs. 84.4% means reviewers don't trust what agents open.",
      "Track how much staff-engineer time goes to waiting on or untangling AI diffs instead of roadmap work.",
      "Read five real agent session transcripts. If most tool calls grep directories and guess call chains, the bottleneck is missing system context.",
      "Check whether agents cite cross-module rules and downstream callers, with file and line numbers, before writing a patch.",
    ],
    source: {
      slug: "enterprise-ai-coding-agents-context-wall",
      anchor: "why enterprise AI coding agents hit a context wall",
    },
  },
  {
    id: "score",
    title: "2. Score the tool",
    intro: "Ask each vendor to show, on your code, not a demo repo:",
    items: [
      "Does it parse the repo once into a persistent graph, or does every session re-explore the codebase from scratch?",
      "Are business rules and call chains linked to exact files and line numbers that a reviewer can verify in seconds?",
      "Is the graph served over MCP to the agents your team already uses (Claude Code, Cursor, GitHub Copilot, Codex)?",
      "Does it hold up on legacy COBOL, Java, or .NET monoliths and multi-service flows, not only greenfield repos?",
      "Can it show results on tickets that leave out a rule enforced elsewhere in the code, the case public benchmarks like SWE-bench miss?",
    ],
    source: {
      slug: "enterprise-ai-coding-agents-context-wall",
      anchor: "the hidden-rule benchmark behind these questions",
    },
  },
  {
    id: "scope",
    title: "3. Scope a 21-day proof of value",
    intro: "Agree on what done looks like before connecting a single repository.",
    items: [
      "Pick one hard repo and 5–10 real tickets.",
      "Define a baseline metric, such as hidden rules caught or review turnaround.",
      "Start the Infosec review in week one, and run security and legal review during the trial, not after it.",
      "Put a Day-21 executive readout on the calendar before kickoff.",
      "Confirm your technical champion can explain the value to their VP without the vendor in the room.",
    ],
    source: {
      slug: "senior-se-to-enterprise-ae-discovery",
      anchor: "how I scope enterprise POVs so they don't drag out",
    },
  },
];
