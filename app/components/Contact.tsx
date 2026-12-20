"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";
import { BOOKING_URL } from "../lib/booking";
import { IDENTIFY_EVENT, userIdFromEmail } from "../lib/datadog";
import { BASE_LOCATION } from "../lib/location";

type FieldName = "name" | "email" | "message";

const FIELD_ERROR_IDS: Record<FieldName, string> = {
  name: "name-error",
  email: "email-error",
  message: "message-error",
};

function dispatchLog(
  level: "debug" | "info" | "warn" | "error",
  message: string,
  context: Record<string, unknown>
) {
  window.dispatchEvent(
    new CustomEvent("dd:log", {
      detail: { level, message, context },
    })
  );
}

/**
 * On the home page the contact section is a dark band, like Featured above it. As the
 * /contact page it follows the site's light/dark theme. Each class string is written out
 * in full so Tailwind can find it.
 */
const BAND = {
  section: "surface-dark bg-gradient-to-br from-racing-950 via-racing-900 to-racing-900",
  ambient: "",
  rule: "bg-tan-400/70",
  eyebrow: "text-tan-300",
  heading: "text-white",
  accent: "text-tan-300",
  lead: "text-tan-100/80",
  divider: "border-tan-400/20",
  detail: "text-tan-100",
  icon: "text-tan-300",
  emailLink: "hover:text-tan-300",
  booking:
    "border-tan-300/45 text-tan-100 hover:bg-tan-50 hover:text-racing-950 hover:border-tan-50",
  note: "text-tan-100/80",
  noteLink: "text-tan-200 hover:text-white",
  card: "surface-card-dark border-tan-400/25",
  label: "text-tan-200",
  required: "text-tan-400",
  field:
    "bg-racing-800/80 border-tan-400/35 text-white placeholder-tan-200/45 focus:border-tan-300",
  error: "text-red-300",
  button: "bg-tan-400 text-racing-950 hover:bg-tan-300 shadow-black/20",
  sent: "text-tan-300",
  fineprint: "text-tan-200/65",
  fineprintLink: "hover:text-tan-100",
};

const THEMED: typeof BAND = {
  section:
    "bg-white dark:bg-racing-950 dark:bg-gradient-to-br dark:from-racing-950 dark:via-racing-900 dark:to-racing-900",
  ambient: "hidden dark:block",
  rule: "bg-tan-400 dark:bg-tan-400/70",
  eyebrow: "text-tan-600 dark:text-tan-300",
  heading: "text-racing-900 dark:text-white",
  accent: "text-tan-600 dark:text-tan-300",
  lead: "text-tan-900/85 dark:text-tan-100/80",
  divider: "border-tan-200/85 dark:border-tan-400/20",
  detail: "text-racing-900 dark:text-tan-100",
  icon: "text-tan-600 dark:text-tan-300",
  emailLink: "hover:text-racing-600 dark:hover:text-tan-300",
  booking:
    "border-racing-800/40 text-racing-900 hover:bg-racing-800 hover:text-tan-50 hover:border-racing-800 dark:border-tan-300/45 dark:text-tan-100 dark:hover:bg-tan-50 dark:hover:text-racing-950 dark:hover:border-tan-50",
  note: "text-tan-900/85 dark:text-tan-100/80",
  noteLink: "text-racing-700 hover:text-racing-900 dark:text-tan-200 dark:hover:text-white",
  card: "surface-card border-tan-200/90 bg-tan-50/60 dark:border-tan-400/25 dark:bg-racing-950/70",
  label: "text-racing-900 dark:text-tan-200",
  required: "text-tan-600 dark:text-tan-400",
  field:
    "bg-white border-tan-500 text-racing-950 placeholder-tan-700/55 focus:border-racing-600 dark:bg-racing-800/80 dark:border-tan-400/35 dark:text-white dark:placeholder-tan-200/45 dark:focus:border-tan-300",
  error: "text-red-700 dark:text-red-300",
  button:
    "bg-racing-800 text-tan-50 hover:bg-racing-700 shadow-racing-950/15 dark:bg-tan-400 dark:text-racing-950 dark:hover:bg-tan-300 dark:shadow-black/20",
  sent: "text-racing-700 dark:text-tan-300",
  fineprint: "text-tan-800/80 dark:text-tan-200/65",
  fineprintLink: "hover:text-racing-900 dark:hover:text-tan-100",
};

type ContactProps = {
  /** Render as the main content of /contact (page heading, room for the fixed navbar). */
  asPage?: boolean;
};

export default function Contact({ asPage = false }: ContactProps) {
  const Heading = asPage ? "h1" : "h2";
  const c = asPage ? THEMED : BAND;
  const bookingUrl = BOOKING_URL;
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    _gotcha: "",
  });
  const [invalidFields, setInvalidFields] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [toolActive, setToolActive] = useState(false);

  useEffect(() => {
    const doc = document as Document & { modelContext?: EventTarget };
    const ctx = doc.modelContext;
    if (!ctx) return;

    const target = "ontoolactivated" in ctx ? ctx : window;
    const onActivated = (event: Event) => {
      const toolEvent = event as Event & { toolName?: string };
      if (toolEvent.toolName === "send-contact-message") {
        setToolActive(true);
      }
    };
    const onCancel = (event: Event) => {
      const toolEvent = event as Event & { toolName?: string };
      if (toolEvent.toolName === "send-contact-message") {
        setToolActive(false);
      }
    };

    target.addEventListener("toolactivated", onActivated);
    target.addEventListener("toolcancel", onCancel);
    return () => {
      target.removeEventListener("toolactivated", onActivated);
      target.removeEventListener("toolcancel", onCancel);
    };
  }, []);

  const updateField = (field: FieldName, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const syncFieldAria = (
    field: FieldName,
    el: HTMLInputElement | HTMLTextAreaElement,
    forceShowInvalid = false
  ) => {
    const isInvalid = forceShowInvalid
      ? !el.validity.valid
      : el.matches(":user-invalid");
    setInvalidFields((prev) =>
      prev[field] === isInvalid ? prev : { ...prev, [field]: isInvalid }
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nativeEvent = e.nativeEvent as SubmitEvent & {
      agentInvoked?: boolean;
      respondWith?: (promise: Promise<unknown>) => void;
    };

    const runSubmit = (async () => {
      if (form._gotcha.trim() !== "") {
        dispatchLog("warn", "Contact form honeypot triggered", { form: "contact" });
        setStatus("sent");
        setForm({ name: "", email: "", message: "", _gotcha: "" });
        setInvalidFields({ name: false, email: false, message: false });
        return "Message received.";
      }

      const submittedName = form.name.trim();
      const submittedEmail = form.email.trim().toLowerCase();
      const submittedMessage = form.message.trim();

      const missing: string[] = [];
      if (!submittedName) missing.push("name");
      if (!submittedEmail) missing.push("email");
      if (!submittedMessage) missing.push("message");
      if (missing.length > 0) {
        return `Validation failed: missing required fields (${missing.join(", ")}).`;
      }

      setStatus("sending");
      try {
        const res = await fetch("https://formspree.io/f/mkoqyawr", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: submittedName,
            email: submittedEmail,
            message: submittedMessage,
          }),
        });
        if (res.ok) {
          setStatus("sent");
          setForm({ name: "", email: "", message: "", _gotcha: "" });
          setInvalidFields({ name: false, email: false, message: false });
          // Name the visitor in Datadog (ignored without analytics consent), then record the send.
          // Identify is sent first so the action below already carries the user.
          const userId = await userIdFromEmail(submittedEmail).catch(() => null);
          if (userId) {
            window.dispatchEvent(
              new CustomEvent(IDENTIFY_EVENT, {
                detail: { id: userId, name: submittedName, email: submittedEmail },
              })
            );
          }
          window.dispatchEvent(
            new CustomEvent("dd:rum-action", {
              detail: { name: "contact_form_submitted" },
            })
          );
          dispatchLog("info", "Contact form submitted", {
            form: "contact",
            status: res.status,
          });
          return "Message sent to Ryan J. Richards.";
        }
        setStatus("error");
        dispatchLog("error", "Contact form submission failed", {
          form: "contact",
          status: res.status,
        });
        return "Failed to send message. Please try again.";
      } catch (err) {
        setStatus("error");
        dispatchLog("error", "Contact form network error", {
          form: "contact",
          error: err instanceof Error ? err.message : "unknown",
        });
        return "Failed to send message due to a network error.";
      } finally {
        setToolActive(false);
      }
    })();

    if (nativeEvent.agentInvoked && typeof nativeEvent.respondWith === "function") {
      nativeEvent.respondWith(runSubmit);
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className={`section-parallax-scope relative overflow-clip ${c.section} ${
        asPage ? "min-h-dvh pt-28 pb-24" : "py-24 border-t border-tan-400/25"
      }`}
    >
      {/* Ambient radial glow + subtle luxury grain */}
      <div
        aria-hidden="true"
        className={`${c.ambient} section-parallax-layer pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(194,149,94,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(39,105,79,0.22),transparent_60%)]`}
      />
      <div
        aria-hidden="true"
        className={`${c.ambient} pointer-events-none absolute inset-0 bg-luxury-grain`}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className={`h-px w-8 ${c.rule}`} aria-hidden="true" />
              <p className={`text-xs font-semibold tracking-[0.22em] uppercase ${c.eyebrow}`}>
                {asPage ? "CONTACT" : "06 / CONTACT"}
              </p>
            </div>
            <Heading
              className={`font-display font-semibold tracking-tight mb-6 ${c.heading} ${
                asPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
              }`}
            >
              Let&apos;s{" "}
              <span className={c.accent}>connect</span>
            </Heading>
            <p className={`text-base sm:text-[17px] leading-relaxed mb-8 ${c.lead}`}>
              If you lead an engineering organization working through legacy modernization or AI
              coding adoption, or just want to compare notes on enterprise sales and developer
              tools, send a note and I&apos;ll get back to you.
            </p>
            <div className={`space-y-4 pt-2 border-t ${c.divider}`}>
              <div className={`flex items-center gap-3 pt-4 ${c.detail}`}>
                <svg
                  className={`w-5 h-5 shrink-0 ${c.icon}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:ryan@ryanjrichards.io"
                  data-rum-action="contact_email"
                  className={`text-base transition-colors ${c.emailLink}`}
                >
                  ryan@ryanjrichards.io
                </a>
              </div>
              <div className={`flex items-center gap-3 ${c.detail}`}>
                <svg
                  className={`w-5 h-5 shrink-0 ${c.icon}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-base">{BASE_LOCATION.label}</span>
              </div>
              {bookingUrl && (
                <div className="pt-2">
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-rum-action="contact_booking_click"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded border text-base font-medium transition-colors ${c.booking}`}
                  >
                    <span>Schedule a 15-Min Call</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
              <p className={`pt-2 text-sm ${c.note}`}>
                Not ready for a call? Start with the free{" "}
                <Link
                  href="/mcp-evaluation-checklist"
                  data-rum-action="contact_checklist_click"
                  className={`underline underline-offset-2 ${c.noteLink}`}
                >
                  MCP evaluation checklist
                </Link>
                , no sign-up needed.
              </p>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn stagger={1}>
            <div
              data-spotlight
              className={`overflow-clip rounded-2xl p-6 sm:p-8 border backdrop-blur-sm ${c.card}`}
            >
              <form
                action="https://formspree.io/f/mkoqyawr"
                method="POST"
                onSubmit={handleSubmit}
                data-tool-active={toolActive ? "true" : undefined}
                className="space-y-5"
                {...({
                  toolname: "send-contact-message",
                  tooldescription: "Send a contact message to Ryan J. Richards.",
                } as Record<string, string>)}
              >
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form._gotcha}
                onChange={(e) => setForm({ ...form, _gotcha: e.target.value })}
                className="hidden"
              />
              <div>
                <label htmlFor="name" className={`block text-[15px] font-medium mb-1.5 ${c.label}`}>
                  Name <span aria-hidden="true" className={c.required}>*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={form.name}
                  aria-invalid={invalidFields.name}
                  aria-describedby={invalidFields.name ? FIELD_ERROR_IDS.name : undefined}
                  data-error={FIELD_ERROR_IDS.name}
                  onChange={(e) => {
                    updateField("name", e.target.value);
                    if (invalidFields.name) syncFieldAria("name", e.currentTarget, true);
                  }}
                  onBlur={(e) => syncFieldAria("name", e.currentTarget)}
                  onInvalid={(e) => syncFieldAria("name", e.currentTarget, true)}
                  placeholder="Jane Smith"
                  className={`contact-field w-full px-4 py-3 border rounded focus-visible:outline-2 focus-visible:outline-tan-400 focus-visible:outline-offset-2 transition-colors text-base ${c.field}`}
                />
                <p
                  id={FIELD_ERROR_IDS.name}
                  className={`field-error items-center gap-1.5 mt-1.5 text-xs ${c.error}`}
                >
                  <span aria-hidden="true">⚠</span>
                  <span>Error: Please enter your name.</span>
                </p>
              </div>
              <div>
                <label htmlFor="email" className={`block text-[15px] font-medium mb-1.5 ${c.label}`}>
                  Email <span aria-hidden="true" className={c.required}>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={form.email}
                  aria-invalid={invalidFields.email}
                  aria-describedby={invalidFields.email ? FIELD_ERROR_IDS.email : undefined}
                  data-error={FIELD_ERROR_IDS.email}
                  onChange={(e) => {
                    updateField("email", e.target.value);
                    if (invalidFields.email) syncFieldAria("email", e.currentTarget, true);
                  }}
                  onBlur={(e) => syncFieldAria("email", e.currentTarget)}
                  onInvalid={(e) => syncFieldAria("email", e.currentTarget, true)}
                  placeholder="jane@company.com"
                  className={`contact-field w-full px-4 py-3 border rounded focus-visible:outline-2 focus-visible:outline-tan-400 focus-visible:outline-offset-2 transition-colors text-base ${c.field}`}
                />
                <p
                  id={FIELD_ERROR_IDS.email}
                  className={`field-error items-center gap-1.5 mt-1.5 text-xs ${c.error}`}
                >
                  <span aria-hidden="true">⚠</span>
                  <span>Error: Enter an email address in the format you@example.com.</span>
                </p>
              </div>
              <div>
                <label htmlFor="message" className={`block text-[15px] font-medium mb-1.5 ${c.label}`}>
                  Message <span aria-hidden="true" className={c.required}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  aria-invalid={invalidFields.message}
                  aria-describedby={invalidFields.message ? FIELD_ERROR_IDS.message : undefined}
                  data-error={FIELD_ERROR_IDS.message}
                  onChange={(e) => {
                    updateField("message", e.target.value);
                    if (invalidFields.message) syncFieldAria("message", e.currentTarget, true);
                  }}
                  onBlur={(e) => syncFieldAria("message", e.currentTarget)}
                  onInvalid={(e) => syncFieldAria("message", e.currentTarget, true)}
                  placeholder="Tell me about your engineering team, codebase challenges, or what you'd like to discuss..."
                  className={`contact-field contact-textarea w-full px-4 py-3 border rounded focus-visible:outline-2 focus-visible:outline-tan-400 focus-visible:outline-offset-2 transition-colors text-base resize-y ${c.field}`}
                  {...({
                    toolparamdescription:
                      "Topic, engineering team context, or question for Ryan",
                  } as Record<string, string>)}
                />
                <p
                  id={FIELD_ERROR_IDS.message}
                  className={`field-error items-center gap-1.5 mt-1.5 text-xs ${c.error}`}
                >
                  <span aria-hidden="true">⚠</span>
                  <span>Error: Please enter a message.</span>
                </p>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className={`w-full px-6 py-3 font-semibold rounded hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed transition-[transform,background-color,opacity,box-shadow] shadow-lg text-base cursor-pointer ${c.button}`}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
              <div className="min-h-[1.25rem]">
                <p role="status" className={`text-sm text-center ${c.sent}`}>
                  {status === "sent" ? "Thanks! Your message was sent. I'll be in touch soon." : ""}
                </p>
                <p role="alert" className={`text-sm text-center ${c.error}`}>
                  {status === "error" ? "Something went wrong. Please try again." : ""}
                </p>
              </div>
              <p className={`text-xs text-center leading-relaxed ${c.fineprint}`}>
                Messages are delivered via Formspree. See the{" "}
                <Link href="/privacy" className={`underline underline-offset-2 ${c.fineprintLink}`}>
                  privacy notice
                </Link>{" "}
                for how site analytics work, including how your name and email are linked to your
                visit.
              </p>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
