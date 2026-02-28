"use client";

import { useEffect } from "react";

export default function DatadogRum() {
  useEffect(() => {
    import("@datadog/browser-rum").then(({ datadogRum }) => {
      datadogRum.init({
        applicationId: "bce906c9-06f5-463f-948e-c467a5b23bea",
        clientToken: "pub_retired_token",
        site: "datadoghq.com",
        service: "portfolio",
        env: process.env.NODE_ENV,
        version: "1.0.0",
        sessionSampleRate: 100,
        sessionReplaySampleRate: 100,
        trackBfcacheViews: true,
        defaultPrivacyLevel: "mask-user-input",
      });
    });
  }, []);

  return null;
}
