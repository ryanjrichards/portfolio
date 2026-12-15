"use client";

import { useEffect } from "react";
import type { PropagatorType, TracingOption } from "@datadog/browser-rum";

type RumUser = {
  id?: string;
  name?: string;
  email?: string;
};

type LogLevel = "debug" | "info" | "warn" | "error";

const ALLOWED_LOG_LEVELS = new Set<LogLevel>(["debug", "info", "warn", "error"]);

const CLIENT_TOKEN = "pubb64caf2b317cae7c8c8f97049374fcf6";
const SITE = "datadoghq.com";
const SERVICE = "portfolio";
const ENV = process.env.NODE_ENV ?? "production";
const VERSION = process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0";
const PRODUCTION_ORIGIN = "https://ryanjrichards.io";
const TRACE_PROPAGATOR_TYPES: PropagatorType[] = ["tracecontext", "datadog"];

const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign"] as const;

let rumInitialized = false;
let logsInitialized = false;
let rumModulePromise: Promise<typeof import("@datadog/browser-rum")> | null = null;
let logsModulePromise: Promise<typeof import("@datadog/browser-logs")> | null = null;

function getRum() {
  if (!rumModulePromise) {
    rumModulePromise = import("@datadog/browser-rum");
  }
  return rumModulePromise;
}

function getLogs() {
  if (!logsModulePromise) {
    logsModulePromise = import("@datadog/browser-logs");
  }
  return logsModulePromise;
}

function getAllowedTracingUrls(): TracingOption[] {
  const urls: TracingOption[] = [
    {
      match: PRODUCTION_ORIGIN,
      propagatorTypes: TRACE_PROPAGATOR_TYPES,
    },
  ];

  if (ENV !== "production" && process.env.NEXT_PUBLIC_DD_ENABLE_DEV === "true") {
    const currentOrigin = window.location.origin;
    if (
      currentOrigin &&
      currentOrigin !== "null" &&
      currentOrigin !== PRODUCTION_ORIGIN
    ) {
      urls.push({
        match: currentOrigin,
        propagatorTypes: TRACE_PROPAGATOR_TYPES,
      });
    }
  }

  return urls;
}

function applyUtmContext(target: {
  setGlobalContextProperty: (key: string, value: string) => void;
}) {
  const params = new URLSearchParams(window.location.search);
  for (const key of UTM_PARAMS) {
    const value = params.get(key);
    if (value) {
      target.setGlobalContextProperty(key, value);
    }
  }
}

export default function DatadogRum() {
  useEffect(() => {
    if (ENV !== "production" && process.env.NEXT_PUBLIC_DD_ENABLE_DEV !== "true") {
      return;
    }

    let active = true;

    const initObservability = () => {
      if (!active) return;

      getRum()
        .then(({ datadogRum }) => {
          if (!active || rumInitialized) return;
          rumInitialized = true;

          datadogRum.init({
            applicationId: "f64eea10-d872-4f64-a263-a07392cf97b9",
            clientToken: CLIENT_TOKEN,
            site: SITE,
            service: SERVICE,
            env: ENV,
            version: VERSION,
            sessionSampleRate: 100,
            sessionReplaySampleRate: 100,
            trackUserInteractions: true,
            trackResources: true,
            trackLongTasks: true,
            defaultPrivacyLevel: "mask-user-input",
            allowedTracingUrls: getAllowedTracingUrls(),
          });

          applyUtmContext(datadogRum);
        })
        .catch(() => {});

      getLogs()
        .then(({ datadogLogs }) => {
          if (!active || logsInitialized) return;
          logsInitialized = true;

          datadogLogs.init({
            clientToken: CLIENT_TOKEN,
            site: SITE,
            service: SERVICE,
            env: ENV,
            version: VERSION,
            sessionSampleRate: 100,
            forwardErrorsToLogs: true,
            forwardConsoleLogs: ["error", "warn"],
          });

          applyUtmContext(datadogLogs);
        })
        .catch(() => {});
    };

    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const scheduleInit = () => {
      if (!active) return;
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(initObservability, { timeout: 2500 });
      } else {
        const schedulerApi = (
          window as Window & { scheduler?: { yield?: () => Promise<void> } }
        ).scheduler;
        if (schedulerApi && typeof schedulerApi.yield === "function") {
          schedulerApi.yield().then(initObservability).catch(() => {});
        } else {
          timeoutHandle = setTimeout(initObservability, 0);
        }
      }
    };

    if (document.readyState === "complete") {
      scheduleInit();
    } else {
      window.addEventListener("load", scheduleInit, { once: true });
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const actionEl = target.closest<HTMLElement>("[data-rum-action]");
      if (!actionEl) return;

      const actionName = actionEl.getAttribute("data-rum-action");
      if (!actionName) return;

      const href = actionEl.getAttribute("href") ?? undefined;
      getRum()
        .then(({ datadogRum }) => {
          datadogRum.addAction(actionName, { href });
        })
        .catch(() => {});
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
      const hasUser = Boolean(user && (user.id || user.name || user.email));

      getRum()
        .then(({ datadogRum }) => {
          if (hasUser && user) {
            datadogRum.setUser(user);
          }
          datadogRum.addAction(actionName, context);
        })
        .catch(() => {});

      if (hasUser && user) {
        getLogs()
          .then(({ datadogLogs }) => {
            datadogLogs.setUser(user);
          })
          .catch(() => {});
      }
    };

    const handleCustomUser = (event: Event) => {
      const customEvent = event as CustomEvent<RumUser | { user?: RumUser }>;
      const detail = customEvent.detail;
      const user =
        detail && "user" in detail && detail.user
          ? detail.user
          : (detail as RumUser | undefined);
      if (!user || (!user.id && !user.name && !user.email)) return;

      getRum()
        .then(({ datadogRum }) => {
          datadogRum.setUser(user);
        })
        .catch(() => {});

      getLogs()
        .then(({ datadogLogs }) => {
          datadogLogs.setUser(user);
        })
        .catch(() => {});
    };

    const handleCustomLog = (event: Event) => {
      const customEvent = event as CustomEvent<{
        level?: LogLevel;
        message?: string;
        context?: Record<string, unknown>;
      }>;
      const message = customEvent.detail?.message;
      if (typeof message !== "string" || message.trim() === "") return;

      const requestedLevel = customEvent.detail?.level;
      const level: LogLevel =
        requestedLevel && ALLOWED_LOG_LEVELS.has(requestedLevel)
          ? requestedLevel
          : "info";
      const context = customEvent.detail?.context;

      getLogs()
        .then(({ datadogLogs }) => {
          datadogLogs.logger[level](message, context);
        })
        .catch(() => {});
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("dd:rum-action", handleCustomAction);
    window.addEventListener("dd:rum-user", handleCustomUser);
    window.addEventListener("dd:log", handleCustomLog);

    return () => {
      active = false;
      window.removeEventListener("load", scheduleInit);
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) {
        clearTimeout(timeoutHandle);
      }
      document.removeEventListener("click", handleClick);
      window.removeEventListener("dd:rum-action", handleCustomAction);
      window.removeEventListener("dd:rum-user", handleCustomUser);
      window.removeEventListener("dd:log", handleCustomLog);
    };
  }, []);

  return null;
}
