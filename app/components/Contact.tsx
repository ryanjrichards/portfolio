"use client";

import { useState, FormEvent } from "react";
import FadeIn from "./FadeIn";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mkoqyawr", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-espresso-900 dark:bg-espresso-950 border-t border-espresso-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <FadeIn>
            <p className="text-sm font-semibold tracking-widest text-forest-300 uppercase mb-3">
              Contact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Let&apos;s connect
            </h2>
            <p className="text-espresso-300 leading-relaxed mb-8">
              If you lead an engineering organization and want to talk about how your teams and AI
              agents understand your codebase — or want to connect on enterprise sales and developer
              tools — reach out and I&apos;ll get back to you soon.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-espresso-200">
                <svg className="w-5 h-5 text-forest-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-sm">ryanjrichards0@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-espresso-200">
                <svg className="w-5 h-5 text-forest-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">Greater Cleveland, Ohio</span>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={150}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-espresso-200 mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Smith"
                  className="w-full px-4 py-3 bg-espresso-800/90 border border-espresso-700 rounded text-white placeholder-espresso-400 focus:outline-none focus:border-forest-400 transition-colors text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-espresso-200 mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 bg-espresso-800/90 border border-espresso-700 rounded text-white placeholder-espresso-400 focus:outline-none focus:border-forest-400 transition-colors text-sm"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-espresso-200 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the opportunity or how I can help..."
                  className="w-full px-4 py-3 bg-espresso-800/90 border border-espresso-700 rounded text-white placeholder-espresso-400 focus:outline-none focus:border-forest-400 transition-colors text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="w-full px-6 py-3 bg-forest-600 text-white font-medium rounded border border-white/15 hover:bg-forest-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-sm"
              >
                {status === "sending"
                  ? "Sending..."
                  : status === "sent"
                  ? "Message Sent!"
                  : "Send Message"}
              </button>
              {status === "sent" && (
                <p className="text-sm text-forest-300 text-center">
                  Thanks! I&apos;ll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-300 text-center">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
