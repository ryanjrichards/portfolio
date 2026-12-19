export type Domain = "All" | "Cloud" | "AI & MCP" | "Observability";

export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  domain: Exclude<Domain, "All">;
  credentialId?: string;
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "Associate Cloud Engineer Certification",
    issuer: "Google Cloud",
    issued: "Mar 2026",
    domain: "Cloud",
    credentialId: "d770e50ed7864992b13055b72bd3e099",
    credentialUrl: "https://www.credly.com/badges/f45fbb16-ef36-4446-a987-b0a574d0ab90",
  },
  {
    name: "MCP: Automation in Production",
    issuer: "Hugging Face",
    issued: "Jun 2025",
    domain: "AI & MCP",
    credentialId: "ryanjrichards",
    credentialUrl:
      "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-26.png",
  },
  {
    name: "Fundamentals of MCP",
    issuer: "Hugging Face",
    issued: "Jun 2025",
    domain: "AI & MCP",
    credentialId: "ryanjrichards",
    credentialUrl:
      "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-10.png",
  },
  {
    name: "AWS Certified AI Practitioner Early Adopter",
    issuer: "Amazon Web Services",
    issued: "Jan 2025",
    domain: "AI & MCP",
    credentialId: "609d743f-f2e9-4c64-8a3a-66bb940c46ef",
    credentialUrl: "https://www.credly.com/badges/609d743f-f2e9-4c64-8a3a-66bb940c46ef",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    issued: "Dec 2024",
    domain: "Cloud",
    credentialId: "C1A3FB6AB6DB3F2C",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "Nov 2024",
    domain: "Cloud",
    credentialId: "7ba87c0d-c2c5-4ba2-b494-c6e7fd7aa286",
    credentialUrl: "https://www.credly.com/badges/7ba87c0d-c2c5-4ba2-b494-c6e7fd7aa286",
  },
  {
    name: "3 Pillar Demo Certified Sales Engineer",
    issuer: "Datadog",
    issued: "Nov 2024",
    domain: "Observability",
    credentialId: "70e10315-2573-44f8-9758-4bedbb6a924d",
  },
  {
    name: "Datadog Certified: APM & Distributed Tracing Fundamentals",
    issuer: "Datadog",
    issued: "Nov 2024",
    domain: "Observability",
    credentialId: "c8dd84d7-dd02-429a-a98d-0e1f1ccabb03",
    credentialUrl: "https://www.credly.com/badges/a4b06775-4898-4e62-8e4d-618c1646080b",
  },
  {
    name: "Datadog Certified: Log Management Fundamentals",
    issuer: "Datadog",
    issued: "Oct 2024",
    domain: "Observability",
    credentialId: "b9e7ea8c-3c0c-48e2-a716-24345336b98a",
    credentialUrl: "https://www.credly.com/badges/44b2f740-28dd-42eb-b1b1-54bc74d71ddd",
  },
  {
    name: "Datadog Certified: Datadog Fundamentals",
    issuer: "Datadog",
    issued: "Sep 2024",
    domain: "Observability",
  },
];
