import { BASE_LOCATION } from "./location";

/**
 * Work history for /resume and llms-full.txt (a unit test keeps them in step).
 *
 * Written to the usual recruiter guidance: reverse-chronological, one header per company with
 * promotions stacked under it, 3–5 bullets for recent roles and 1–2 for older ones, each
 * leading with its result. Every figure here is also on LinkedIn or in a cited source.
 */
export type Role = { title: string; dates: string; location: string; bullets: string[] };
export type Employer = { company: string; dates: string; roles: Role[] };

export const RESUME_SUMMARY =
  "Enterprise Account Executive at CoreStory with 8+ years across code intelligence, observability, AI, and enterprise SaaS, and $8M+ in closed-won business. A technical path from Applied Engineer to Senior Enterprise Sales Engineer earns credibility with CTOs and VPs of Engineering and shortens deal cycles. Full-cycle seller grounded in consultative discovery, scoped proofs of value, and MEDDPICC qualification.";

export const experience: Employer[] = [
  {
    company: "CoreStory",
    dates: "Nov 2026 – Present",
    roles: [
      {
        title: "Enterprise Account Executive",
        dates: "Nov 2026 – Present",
        location: BASE_LOCATION.label,
        bullets: [
          "Own full-cycle enterprise deals with CTOs and VPs of Engineering at regulated and Fortune 2000 companies, from technical discovery and repo-grounded proofs of value through business case, negotiation, and close",
          "Position CoreStory for legacy modernization and AI coding programs across financial services, insurance, healthcare, telecom, retail, and logistics",
          "Translate codebase modernization and AI coding reliability challenges into ROI narratives for engineering and executive leadership",
        ],
      },
    ],
  },
  {
    company: "Datadog",
    dates: "Jul 2024 – Nov 2026",
    roles: [
      {
        title: "Senior Enterprise Sales Engineer",
        dates: "Oct 2026 – Nov 2026",
        location: "Greater Cleveland, Ohio",
        bullets: [],
      },
      {
        title: "Enterprise Sales Engineer",
        dates: "Jul 2024 – Oct 2026",
        location: "Greater Cleveland, Ohio",
        bullets: [
          "Named 2025 SE Overachiever of the Year and 2x SE of the Quarter; exceeded quota in 5 of 6 full quarters, peaking at 309% (Q2 2025) and 310% (Q3 2026)",
          "Drove deal strategy and technical qualification across 30+ enterprise and Fortune 1000 accounts, advancing six- and seven-figure opportunities from discovery through close",
          "Generated $3M+ in pipeline through proof-of-value engagements with defined success criteria and multi-threaded stakeholder groups, accelerating contract decisions",
          "Ran value-based discovery with engineering, SRE, and executive stakeholders, tying Datadog to incident reduction, digital revenue protection, and cloud modernization",
          "Sourced net-new pipeline through targeted outbound into whitespace accounts, and improved forecast accuracy through MEDDIC-based deal inspection",
        ],
      },
    ],
  },
  {
    company: "Appen",
    dates: "Feb 2022 – Jul 2024",
    roles: [
      {
        title: "Applied AI Solutions Architect (Pre-Sales)",
        dates: "Feb 2022 – Jul 2024",
        location: "Greater Cleveland, Ohio",
        bullets: [
          "Led the Solutions Architect team in closed-won revenue and customer meeting volume, owning six-figure+ AI training and evaluation deals with leading model builders and Fortune 500 enterprises from prospecting through close",
          "Generated $4M in annual pipeline by directing technical discovery and qualification that shaped deal strategy, scope, and commercial approach",
          "Increased win rates by 35% on complex enterprise opportunities with tailored demos and solution narratives against competitors",
          "Expanded annual account revenue by $700K+ through upsell and renewal motions tied to delivery outcomes",
          "Contributed to PANDA Plus, Cohere's preference fine-tuning program for its Command model: 200 vetted expert contributors and 2,400+ expert hours in 12 weeks, integrated live with Command's API",
        ],
      },
    ],
  },
  {
    company: "Thentia",
    dates: "May 2021 – Feb 2022",
    roles: [
      {
        title: "Sales Engineer",
        dates: "May 2021 – Feb 2022",
        location: "Greater Cleveland, Ohio",
        bullets: [
          "Owned the technical sales cycle as sole Sales Engineer for multiple $1M+ ARR enterprise opportunities, from discovery and demo through contract signature",
          "Led executive demos and deep dives for regulatory and public sector buyers, resolving security, workflow, and integration requirements",
          "Automated CRM workflows and sales processes, improving pipeline rigor and forecast accuracy",
        ],
      },
    ],
  },
  {
    company: "Lakeside Software",
    dates: "Jun 2018 – May 2021",
    roles: [
      {
        title: "Sales Engineer, Systems Integrators (IBM/Kyndryl & Lenovo)",
        dates: "Aug 2020 – May 2021",
        location: "Greater Cleveland, Ohio",
        bullets: [
          "Captured a multi-million-dollar enterprise deal through SI partners, contributing to 426% quota attainment, by leading technical validation and co-selling with IBM/Kyndryl and Lenovo",
          "Built self-heal automation that delivered measurable help desk cost savings, strengthening renewals and opening expansion opportunities",
        ],
      },
      {
        title: "Technical Account Manager",
        dates: "Apr 2019 – Aug 2020",
        location: "Ann Arbor, Michigan",
        bullets: [
          "Retained 95% of a $2M+ book of business across 20 enterprise accounts, owning renewals and expansion",
          "Ran executive QBRs demonstrating ROI and expanded adoption into new teams, securing multi-year renewals",
        ],
      },
      {
        title: "Applied Engineer",
        dates: "Jun 2018 – Apr 2019",
        location: "Ann Arbor, Michigan",
        bullets: [
          "Built customer-facing reports, dashboards, and integrations (Power BI, Intel EMA, custom data forwarding) that shortened deal cycles and time-to-value",
        ],
      },
    ],
  },
];
