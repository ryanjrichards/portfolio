import type { Metadata } from "next";
import ConsentSettingsButton from "../components/ConsentSettingsButton";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SectionLink from "../components/SectionLink";
import { slugify } from "../lib/anchors";

const LAST_UPDATED = "December 16, 2026";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What ryanjrichards.io collects, why, who processes it, and how to change your analytics choice.",
  alternates: { canonical: "/privacy" },
};

/** A section heading people can link to, e.g. /privacy#contact-form. */
function Heading({ children }: { children: string }) {
  const id = slugify(children);
  return (
    <div className="group flex items-baseline gap-1 mt-10 mb-3">
      <h2 id={id} className="scroll-mt-24 font-display text-2xl font-semibold text-racing-900 dark:text-white">
        {children}
      </h2>
      <SectionLink id={id} label={children} />
    </div>
  );
}
const p = "text-base text-tan-900/85 dark:text-tan-100/85 leading-relaxed mb-4";
const li = "text-base text-tan-900/85 dark:text-tan-100/85 leading-relaxed";
const a = "underline underline-offset-2 text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative pt-28 pb-20 bg-white dark:bg-racing-900 min-h-dvh"
      >
        <article className="max-w-3xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
              PRIVACY
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.1] mb-4">
            Privacy notice
          </h1>
          <p className="text-sm text-tan-700/85 dark:text-tan-300/80 mb-8">
            Last updated {LAST_UPDATED}
          </p>

          <p className={p}>
            This is the personal site of Ryan J. Richards, who is responsible for the data described
            here. Questions or requests go to{" "}
            <a href="mailto:ryan@ryanjrichards.io" className={a}>
              ryan@ryanjrichards.io
            </a>
            .
          </p>

          <Heading>Analytics (Datadog)</Heading>
          <p className={p}>
            The site uses Datadog Real User Monitoring, Session Replay and Browser Logs to see how
            pages perform and how they are used. That covers pages viewed, links and buttons
            clicked, load and response times, browser errors, browser and device type, approximate
            location derived from your IP address, and campaign tags in the link you followed (such
            as <code>utm_source</code>). Session Replay records about one in five visits as you use the page, with
            everything you type in form fields masked. Datadog stores a first-party cookie named{" "}
            <code>_dd_s</code> that groups page views into one visit and holds a random visitor ID,
            so it can tell when the same browser comes back. The cookie lasts up to a year.
          </p>
          <p className={p}>
            If you send a message through the contact form while analytics is on, your name and
            email address are attached to your Datadog visit, along with an ID derived from your
            email. That links the visit, and earlier and later visits from the same browser, to you,
            so I can see which pages you read. Your message is never sent to Datadog. Your identity is
            kept in your browser&apos;s local storage for up to 90 days so later visits stay linked.
            Turning analytics off removes it from your browser, along with the visitor ID cookie.
          </p>
          <p className={p}>
            If you visit from the EU, the EEA, the United Kingdom or Switzerland, none of this loads
            until you allow it. Elsewhere it is on by default. Anyone can change their choice here:
          </p>
          <ConsentSettingsButton />

          <Heading>Contact form</Heading>
          <p className={p}>
            The name, email address and message you send through the contact form go to{" "}
            <a href="https://formspree.io/legal/privacy-policy" className={a} target="_blank" rel="noopener noreferrer">
              Formspree
            </a>
            , which delivers them to my email, so I can reply to you. If analytics is on, your name
            and email are also linked to your visit in Datadog, as described above; what you wrote
            is not.
          </p>

          <Heading>Hosting and security</Heading>
          <p className={p}>
            Requests pass through Cloudflare, which processes your IP address and request details
            to deliver the site and block attacks. The server records requests in Datadog
            application monitoring and security tools, which can include your IP address and
            browser details, to keep the site working and secure. If your browser blocks something
            under the site&apos;s security policy, it reports the page and the blocked address to
            Datadog. This processing does not depend on the analytics choice above.
          </p>

          <Heading>Embedded and linked services</Heading>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li className={li}>
              The demo video loads from YouTube&apos;s privacy-enhanced domain
              (youtube-nocookie.com) only after you press play; Google&apos;s privacy policy then
              applies.
            </li>
            <li className={li}>
              The booking link opens Google Calendar, and profile links open LinkedIn, GitHub,
              Credly or Hugging Face, each under its own privacy policy.
            </li>
          </ul>

          <Heading>Stored in your browser</Heading>
          <p className={p}>
            Your light or dark theme and your analytics choice are kept in your browser&apos;s local
            storage, and whether your region needs an analytics choice is kept for the current
            visit. None of these are sent anywhere. With analytics on, Datadog also keeps the items
            described above in local storage, plus a copy of its settings for this site, which holds
            nothing about you.
          </p>

          <Heading>Retention and your rights</Heading>
          <p className={p}>
            Analytics data is kept for the retention periods set in the site&apos;s Datadog account,
            and contact messages are kept in my email for as long as the conversation is useful.
            You can ask to see, correct or delete data about you by emailing{" "}
            <a href="mailto:ryan@ryanjrichards.io" className={a}>
              ryan@ryanjrichards.io
            </a>
            . If you are in the EU, EEA, UK or Switzerland you can also complain to your data
            protection authority.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
