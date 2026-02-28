import FadeIn from "./FadeIn";

const certifications = [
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
  "Amazon Web Services": "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  "Microsoft": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  "Datadog": "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  "Hugging Face": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
  "LinkedIn": "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  "Appen": "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-3">
              Certifications
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              Licenses &amp; Credentials
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 flex flex-col gap-3"
              >
                <span
                  className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full ${
                    issuerColors[cert.issuer] ?? "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                  }`}
                >
                  {cert.issuer}
                </span>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug">{cert.name}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-auto">Issued {cert.issued}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
