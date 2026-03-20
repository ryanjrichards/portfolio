import { getDb } from "./db";
import { lookupIp } from "./geo";

type EventArgs = {
  ip?: string;
  userAgent?: string;
  referrer?: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
};

export type ResumeStats = {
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

export function recordDownload({ ip, userAgent, referrer, source, utm_source, utm_medium, utm_campaign }: EventArgs) {
  const db = getDb();
  const { city, region, country } = lookupIp(ip);
  db.prepare(
    `INSERT INTO resume_downloads (timestamp, ip, user_agent, referrer, source, city, region, country, utm_source, utm_medium, utm_campaign)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(new Date().toISOString(), ip ?? null, userAgent ?? null, referrer ?? null, source ?? null, city, region, country, utm_source ?? null, utm_medium ?? null, utm_campaign ?? null);
}

export function recordView({ ip, userAgent, referrer, source, utm_source, utm_medium, utm_campaign }: EventArgs) {
  const db = getDb();
  const { city, region, country } = lookupIp(ip);
  db.prepare(
    `INSERT INTO resume_views (timestamp, ip, user_agent, referrer, source, city, region, country, utm_source, utm_medium, utm_campaign)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(new Date().toISOString(), ip ?? null, userAgent ?? null, referrer ?? null, source ?? null, city, region, country, utm_source ?? null, utm_medium ?? null, utm_campaign ?? null);
}

export function getResumeStats(): ResumeStats {
  const db = getDb();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 30);
  const cutoffStr = cutoff.toISOString();

  const count = (table: string) =>
    (db.prepare(`SELECT COUNT(*) as n FROM ${table}`).get() as { n: number }).n;

  const count30 = (table: string) =>
    (db.prepare(`SELECT COUNT(*) as n FROM ${table} WHERE timestamp >= ?`).get(cutoffStr) as { n: number }).n;

  const latest = (table: string) =>
    (db.prepare(`SELECT timestamp FROM ${table} ORDER BY timestamp DESC LIMIT 1`).get() as { timestamp: string } | undefined)?.timestamp ?? null;

  const viewsTotal = count("resume_views");
  const downloadsTotal = count("resume_downloads");

  const recentViews = db
    .prepare(`SELECT 'view' as type, timestamp, source, referrer, city, region, country FROM resume_views ORDER BY timestamp DESC LIMIT 20`)
    .all() as ResumeStats["recentActivity"];

  const recentDownloads = db
    .prepare(`SELECT 'download' as type, timestamp, source, referrer, city, region, country FROM resume_downloads ORDER BY timestamp DESC LIMIT 20`)
    .all() as ResumeStats["recentActivity"];

  const recentActivity = [...recentViews, ...recentDownloads]
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, 20);

  return {
    views: { total: viewsTotal, last30Days: count30("resume_views"), last: latest("resume_views") },
    downloads: { total: downloadsTotal, last30Days: count30("resume_downloads"), last: latest("resume_downloads") },
    conversionRate: viewsTotal > 0 ? Math.round((downloadsTotal / viewsTotal) * 100) : 0,
    recentActivity,
  };
}
