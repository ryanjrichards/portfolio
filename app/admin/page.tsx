"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("portfolio_auth") !== "1") {
      router.replace("/login");
    } else {
      setReady(true);
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem("portfolio_auth");
    router.push("/");
  };

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Top bar */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <a href="/" className="text-base font-semibold text-slate-800 dark:text-white tracking-tight">
              Ryan J Richards
            </a>
            <span className="ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
              Admin
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-1">Dashboard</p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, Ryan</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: "Portfolio", value: "Live", href: "/", cta: "View site" },
            { label: "Resume", value: "Published", href: "/resume", cta: "View resume" },
            { label: "Contact form", value: "Active", href: "#contact", cta: "Go to contact" },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5"
            >
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-1">{card.label}</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white mb-3">{card.value}</p>
              <a
                href={card.href}
                className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline"
              >
                {card.cta} →
              </a>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Quick links</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Jump to key sections of your portfolio.</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "About", href: "/#about" },
              { label: "Experience", href: "/#experience" },
              { label: "Certifications", href: "/#certifications" },
              { label: "Skills", href: "/#skills" },
              { label: "Contact", href: "/#contact" },
              { label: "Resume page", href: "/resume" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
