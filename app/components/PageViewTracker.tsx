"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const source = sessionStorage.getItem("portfolio_source") ?? undefined;
    const utm_source = sessionStorage.getItem("portfolio_utm_source") ?? undefined;
    const utm_medium = sessionStorage.getItem("portfolio_utm_medium") ?? undefined;
    const utm_campaign = sessionStorage.getItem("portfolio_utm_campaign") ?? undefined;
    fetch("/api/track-page", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, source, utm_source, utm_medium, utm_campaign }),
    }).catch(() => {});
  }, [pathname]);

  return null;
}
