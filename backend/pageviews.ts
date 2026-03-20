import { getDb } from "./db";
import { lookupIp } from "./geo";

type PageViewArgs = {
  path: string;
  ip?: string;
  userAgent?: string;
  referrer?: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
};

export type PageViewStats = {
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

export function recordPageView({ path, ip, userAgent, referrer, source, utm_source, utm_medium, utm_campaign }: PageViewArgs) {
  const db = getDb();
  const { city, region, country } = lookupIp(ip);
  db.prepare(
    `INSERT INTO page_views (timestamp, path, ip, user_agent, referrer, source, city, region, country, utm_source, utm_medium, utm_campaign)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(new Date().toISOString(), path, ip ?? null, userAgent ?? null, referrer ?? null, source ?? null, city, region, country, utm_source ?? null, utm_medium ?? null, utm_campaign ?? null);
}

export function getPageViewStats(): PageViewStats {
  const db = getDb();

  const now = new Date();
  const cutoff24h = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
  const cutoff30d = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const total = (db.prepare(`SELECT COUNT(*) as n FROM page_views`).get() as { n: number }).n;
  const last24h = (db.prepare(`SELECT COUNT(*) as n FROM page_views WHERE timestamp >= ?`).get(cutoff24h) as { n: number }).n;
  const last30Days = (db.prepare(`SELECT COUNT(*) as n FROM page_views WHERE timestamp >= ?`).get(cutoff30d) as { n: number }).n;

  const topPages = db
    .prepare(`SELECT path, COUNT(*) as count FROM page_views GROUP BY path ORDER BY count DESC LIMIT 10`)
    .all() as { path: string; count: number }[];

  const topSources = db
    .prepare(
      `SELECT COALESCE(NULLIF(source, ''), 'direct') as source, COUNT(*) as count
       FROM page_views GROUP BY source ORDER BY count DESC LIMIT 10`
    )
    .all() as { source: string; count: number }[];

  const topUtmSources = db
    .prepare(
      `SELECT utm_source, utm_medium, utm_campaign, COUNT(*) as count
       FROM page_views WHERE utm_source IS NOT NULL
       GROUP BY utm_source, utm_medium, utm_campaign
       ORDER BY count DESC LIMIT 10`
    )
    .all() as PageViewStats["topUtmSources"];

  const recentActivity = db
    .prepare(`SELECT path, timestamp, source, city, region, country, utm_source, utm_medium, utm_campaign FROM page_views ORDER BY timestamp DESC LIMIT 20`)
    .all() as PageViewStats["recentActivity"];

  return { total, last24h, last30Days, topPages, topSources, topUtmSources, recentActivity };
}
