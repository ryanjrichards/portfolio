"use client";

import { useEffect } from "react";

type RumUser = {
  id?: string;
  name?: string;
  email?: string;
};

let initialized = false;
let rumModulePromise: Promise<typeof import("@datadog/browser-rum")> | null = null;

function getRum() {
  if (!rumModulePromise) {
    rumModulePromise = import("@datadog/browser-rum");
  }
  return rumModulePromise;
}

export default function DatadogRum() {
  useEffect(() => {
    let active = true;

    getRum().then(({ datadogRum }) => {
      if (!active || initialized) return;
      initialized = true;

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

      const params = new URLSearchParams(window.location.search);
      for (const key of ["utm_source", "utm_medium", "utm_campaign"] as const) {
        const value = params.get(key);
        if (value) {
          datadogRum.setGlobalContextProperty(key, value);
        }
      }
    });

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const actionEl = target.closest<HTMLElement>("[data-rum-action]");
      if (!actionEl) return;

      const actionName = actionEl.getAttribute("data-rum-action");
      if (!actionName) return;

      const href = actionEl.getAttribute("href") ?? undefined;
      getRum().then(({ datadogRum }) => {
        datadogRum.addAction(actionName, { href });
      });
    };

    const handleCustomAction = (event: Event) => {
      const customEvent = event as CustomEvent<{
        name?: string;
        context?: Record<string, unknown>;
        user?: RumUser;
      }>;
      const actionName = customEvent.detail?.name;
      if (!actionName) return;

      const user = customEvent.detail?.user;
      const context = customEvent.detail?.context ?? {};

      getRum().then(({ datadogRum }) => {
        if (user && (user.id || user.name || user.email)) {
          datadogRum.setUser(user);
        }
        datadogRum.addAction(actionName, context);
      });
    };

    const handleCustomUser = (event: Event) => {
      const customEvent = event as CustomEvent<RumUser | { user?: RumUser }>;
      const detail = customEvent.detail;
      const user =
        detail && "user" in detail && detail.user
          ? detail.user
          : (detail as RumUser | undefined);
      if (!user || (!user.id && !user.name && !user.email)) return;

      getRum().then(({ datadogRum }) => {
        datadogRum.setUser(user);
      });
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("dd:rum-action", handleCustomAction);
    window.addEventListener("dd:rum-user", handleCustomUser);

    return () => {
      active = false;
      document.removeEventListener("click", handleClick);
      window.removeEventListener("dd:rum-action", handleCustomAction);
      window.removeEventListener("dd:rum-user", handleCustomUser);
    };
  }, []);

  return null;
}
