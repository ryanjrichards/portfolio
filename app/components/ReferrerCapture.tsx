"use client";

import { useEffect } from "react";

export default function ReferrerCapture() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    const utmMedium = params.get("utm_medium");
    const utmCampaign = params.get("utm_campaign");

    // If UTM params are present, always capture them (overrides prior session source)
    if (utmSource) {
      sessionStorage.setItem("portfolio_source", utmSource);
      sessionStorage.setItem("portfolio_utm_source", utmSource);
      if (utmMedium) sessionStorage.setItem("portfolio_utm_medium", utmMedium);
      else sessionStorage.removeItem("portfolio_utm_medium");
      if (utmCampaign) sessionStorage.setItem("portfolio_utm_campaign", utmCampaign);
      else sessionStorage.removeItem("portfolio_utm_campaign");
      return;
    }

    // Fall back to referrer on first touch only
    if (sessionStorage.getItem("portfolio_source")) return;
    sessionStorage.setItem("portfolio_source", document.referrer || "direct");
  }, []);

  return null;
}
