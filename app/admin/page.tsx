"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type ResumeStats = {
  views: { total: number; last30Days: number; last: string | null };
  downloads: { total: number; last30Days: number; last: string | null };
  conversionRate: number;
  recentActivity: Array<{
    type: "view" | "download";
    timestamp: string;
    source: string | null;
    referrer: string | null;
    city: string | null;
    region: string | null;
    country: string | null;
  }>;
};

type PageViewStats = {
  total: number;
  last24h: number;
  last30Days: number;
  topPages: Array<{ path: string; count: number }>;
  topSources: Array<{ source: string; count: number }>;
  topUtmSources: Array<{ utm_source: string; utm_medium: string | null; utm_campaign: string | null; count: number }>;
  recentActivity: Array<{
    path: string;
    timestamp: string;
    source: string | null;
    city: string | null;
    region: string | null;
    country: string | null;
    utm_source: string | null;
    utm_medium: string | null;
    utm_campaign: string | null;
  }>;
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<ResumeStats | null>(null);
  const [pageStats, setPageStats] = useState<PageViewStats | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/track-download").then((r) => r.json()).then(setStats).catch(() => {});
      fetch("/api/track-page").then((r) => r.json()).then(setPageStats).catch(() => {});
    }
  }, [status]);

  if (status === "loading" || !session) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Top bar */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <a href="/" className="text-base font-semibold text-slate-800 dark:text-white tracking-tight">
              Ryan J. Richards
            </a>
            <span className="ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
              Admin
            </span>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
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

        {/* Site status cards */}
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
              <a href={card.href} className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline">
                {card.cta} →
              </a>
            </div>
          ))}
        </div>

        {/* Page view analytics */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-6">Page Views</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8">
            <StatBox label="Total views" value={pageStats?.total} />
            <StatBox label="Last 24 hours" value={pageStats?.last24h} />
            <StatBox label="Last 30 days" value={pageStats?.last30Days} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">Top pages</p>
              {!pageStats || pageStats.topPages.length === 0 ? (
                <p className="text-sm text-slate-400">No data yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {pageStats.topPages.map((p, i) => (
                    <div key={i} className="flex items-center justify-between py-2">
                      <span className="text-sm text-slate-700 dark:text-slate-300 font-mono truncate">{p.path}</span>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white shrink-0 ml-2">{p.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">Top sources</p>
              {!pageStats || pageStats.topSources.length === 0 ? (
                <p className="text-sm text-slate-400">No data yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {pageStats.topSources.map((s, i) => (
                    <div key={i} className="flex items-center justify-between py-2">
                      <span className="text-sm text-slate-700 dark:text-slate-300 truncate">{s.source}</span>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white shrink-0 ml-2">{s.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">Recent visits</p>
              {!pageStats || pageStats.recentActivity.length === 0 ? (
                <p className="text-sm text-slate-400">No activity yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {pageStats.recentActivity.map((v, i) => (
                    <div key={i} className="flex items-center justify-between py-2 gap-4">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-sm font-mono text-slate-700 dark:text-slate-300 truncate">{v.path}</span>
                        <span className="text-xs text-slate-400 truncate hidden sm:block">
                          {[v.city, v.country].filter(Boolean).join(", ") || "—"}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 whitespace-nowrap">{timeAgo(v.timestamp)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* UTM Campaign tracking */}
        {pageStats && pageStats.topUtmSources.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-6">UTM Campaigns</h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              <div className="grid grid-cols-4 pb-2">
                <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">Source</span>
                <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">Medium</span>
                <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">Campaign</span>
                <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase text-right">Visits</span>
              </div>
              {pageStats.topUtmSources.map((u, i) => (
                <div key={i} className="grid grid-cols-4 py-2.5">
                  <span className="text-sm text-slate-700 dark:text-slate-300">{u.utm_source}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{u.utm_medium ?? "—"}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400 truncate pr-2">{u.utm_campaign ?? "—"}</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white text-right">{u.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resume analytics */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-6">Resume Analytics</h2>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 mb-8">
            <StatBox label="Views (all time)" value={stats?.views.total} />
            <StatBox label="Views (30d)" value={stats?.views.last30Days} />
            <StatBox label="Downloads (all time)" value={stats?.downloads.total} />
            <StatBox label="Downloads (30d)" value={stats?.downloads.last30Days} />
            <StatBox
              label="Conversion"
              value={stats ? `${stats.conversionRate}%` : undefined}
              sub="views → downloads"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-8">
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800 px-4 py-3">
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-1">Last view</p>
              <p className="text-slate-700 dark:text-slate-300">
                {stats?.views.last ? new Date(stats.views.last).toLocaleString() : "—"}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800 px-4 py-3">
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-1">Last download</p>
              <p className="text-slate-700 dark:text-slate-300">
                {stats?.downloads.last ? new Date(stats.downloads.last).toLocaleString() : "—"}
              </p>
            </div>
          </div>

          {/* Recent activity */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">Recent activity</p>
            {!stats || stats.recentActivity.length === 0 ? (
              <p className="text-sm text-slate-400">No activity yet.</p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {stats.recentActivity.map((event, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${
                          event.type === "download"
                            ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {event.type}
                      </span>
                      <span className="text-sm text-slate-700 dark:text-slate-300 truncate">
                        {[event.city, event.region, event.country].filter(Boolean).join(", ") || "Unknown location"}
                      </span>
                      <span className="text-xs text-slate-400 truncate hidden sm:block">
                        {event.source && event.source !== "direct" ? event.source : event.referrer ?? "direct"}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 whitespace-nowrap">{timeAgo(event.timestamp)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick links */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Quick links</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Jump to key sections of your portfolio.</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "About", href: "/#about" },
              { label: "Experience", href: "/#experience" },
              { label: "Certifications", href: "/#certifications" },
              { label: "Skills", href: "/#skills" },
              { label: "Projects", href: "/#projects" },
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

function StatBox({ label, value, sub }: { label: string; value?: number | string; sub?: string }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-1">{label}</p>
      <p className="text-2xl font-bold text-slate-900 dark:text-white">{value ?? "—"}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );
}
