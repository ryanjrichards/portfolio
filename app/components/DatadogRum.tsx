"use client";

import { useEffect } from "react";

let initialized = false;

export default function DatadogRum() {
  useEffect(() => {
    if (initialized) return;
    initialized = true;

    import("@datadog/browser-rum").then(({ datadogRum }) => {
      datadogRum.init({
        applicationId: "f64eea10-d872-4f64-a263-a07392cf97b9",
        clientToken: "pubb64caf2b317cae7c8c8f97049374fcf6",
        site: "datadoghq.com",
        service: "portfolio",
        env: process.env.NODE_ENV ?? "production",
        version: "1.0.0",
        sessionSampleRate: 100,
        sessionReplaySampleRate: 100,
        trackUserInteractions: true,
        trackResources: true,
        trackLongTasks: true,
        defaultPrivacyLevel: "mask-user-input",
      });
    });
  }, []);

  return null;
}
