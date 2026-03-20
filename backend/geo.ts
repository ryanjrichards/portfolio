import geoip from "geoip-lite";

export type GeoLocation = {
  city: string | null;
  region: string | null;
  country: string | null;
};

export function lookupIp(ip: string | undefined): GeoLocation {
  if (!ip) return { city: null, region: null, country: null };

  // geoip-lite doesn't resolve loopback/private IPs
  if (ip === "::1" || ip === "127.0.0.1" || ip.startsWith("192.168.") || ip.startsWith("10.")) {
    return { city: "localhost", region: null, country: null };
  }

  const geo = geoip.lookup(ip);
  if (!geo) return { city: null, region: null, country: null };

  return {
    city: geo.city || null,
    region: geo.region || null,
    country: geo.country || null,
  };
}
