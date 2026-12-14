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
  "Google Cloud": "bg-forest-100 text-forest-800 dark:bg-forest-900/60 dark:text-forest-200",
  "Amazon Web Services": "bg-amber-100/80 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  "Microsoft": "bg-espresso-100 text-espresso-800 dark:bg-espresso-800 dark:text-espresso-200",
  "Datadog": "bg-forest-50 text-forest-700 border border-forest-200 dark:bg-forest-900/40 dark:text-forest-300 dark:border-forest-700",
  "Hugging Face": "bg-amber-50 text-amber-900 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-200 dark:border-amber-800",
  "LinkedIn": "bg-espresso-100 text-espresso-700 dark:bg-espresso-800 dark:text-espresso-200",
  "Appen": "bg-espresso-50 text-espresso-700 border border-espresso-200 dark:bg-espresso-800 dark:text-espresso-300 dark:border-espresso-700",
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-espresso-50 dark:bg-espresso-950">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-espresso-500 dark:text-espresso-400 uppercase mb-3">
              Certifications
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-espresso-900 dark:text-white">
              Licenses &amp; Credentials
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-white dark:bg-espresso-900 border border-espresso-200/80 dark:border-espresso-800 rounded-lg p-5 flex flex-col gap-3"
              >
                <span
                  className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full ${
                    issuerColors[cert.issuer] ?? "bg-espresso-100 text-espresso-700 dark:bg-espresso-800 dark:text-espresso-200"
                  }`}
                >
                  {cert.issuer}
                </span>
                <p className="text-sm font-medium text-espresso-900 dark:text-white leading-snug">{cert.name}</p>
                <p className="text-xs text-espresso-400 dark:text-espresso-400 mt-auto">Issued {cert.issued}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
