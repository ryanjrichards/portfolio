import FadeIn from "./FadeIn";

const certifications = [
  {
    name: "Associate Cloud Engineer Certification",
    issuer: "Google Cloud",
    issued: "Mar 2026",
  },
  {
    name: "MCP: Automation in Production",
    issuer: "Hugging Face",
    issued: "Jun 2025",
  },
  {
    name: "Fundamentals of MCP",
    issuer: "Hugging Face",
    issued: "Jun 2025",
  },
  {
    name: "AWS Certified AI Practitioner Early Adopter",
    issuer: "Amazon Web Services",
    issued: "Jan 2025",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    issued: "Dec 2024",
  },
  {
    name: "3 Pillar Demo Certified Sales Engineer",
    issuer: "Datadog",
    issued: "Nov 2024",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "Nov 2024",
  },
  {
    name: "LinkedIn Fundamentals Course",
    issuer: "LinkedIn",
    issued: "Nov 2024",
  },
  {
    name: "Datadog Certified: APM & Distributed Tracing Fundamentals",
    issuer: "Datadog",
    issued: "Nov 2024",
  },
  {
    name: "Datadog Certified: Log Management Fundamentals",
    issuer: "Datadog",
    issued: "Oct 2024",
  },
  {
    name: "Datadog Certified: Datadog Fundamentals",
    issuer: "Datadog",
    issued: "Sep 2024",
  },
  {
    name: "Appen Data Annotation Platform (ADAP) Bootcamp",
    issuer: "Appen",
    issued: "Mar 2022",
  },
];

const issuerColors: Record<string, string> = {
  "Google Cloud": "bg-racing-100 text-racing-800 dark:bg-racing-800 dark:text-racing-200",
  "Amazon Web Services": "bg-tan-200/80 text-tan-900 dark:bg-tan-500/25 dark:text-tan-200",
  "Microsoft": "bg-tan-100 text-tan-800 border border-tan-300/70 dark:bg-racing-800 dark:text-tan-200 dark:border-tan-400/30",
  "Datadog": "bg-racing-50 text-racing-700 border border-racing-200 dark:bg-racing-800/90 dark:text-tan-300 dark:border-racing-600",
  "Hugging Face": "bg-tan-100 text-tan-900 border border-tan-300 dark:bg-tan-600/25 dark:text-tan-200 dark:border-tan-500/40",
  "LinkedIn": "bg-racing-50 text-racing-800 dark:bg-racing-800 dark:text-tan-100",
  "Appen": "bg-tan-50 text-tan-800 border border-tan-200 dark:bg-racing-800 dark:text-tan-200 dark:border-tan-400/25",
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-tan-50 dark:bg-racing-950">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-3">
              Certifications
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-racing-900 dark:text-white">
              Licenses &amp; Credentials
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-white dark:bg-racing-900 border border-tan-200 dark:border-tan-400/20 rounded-lg p-5 flex flex-col gap-3"
              >
                <span
                  className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full ${
                    issuerColors[cert.issuer] ?? "bg-tan-100 text-tan-800 dark:bg-racing-800 dark:text-tan-200"
                  }`}
                >
                  {cert.issuer}
                </span>
                <p className="text-sm font-medium text-racing-900 dark:text-white leading-snug">{cert.name}</p>
                <p className="text-xs text-tan-600/80 dark:text-tan-300/75 mt-auto">Issued {cert.issued}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
