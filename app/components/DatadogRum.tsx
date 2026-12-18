"use client";

import { useEffect } from "react";
import type { PropagatorType, TracingOption } from "@datadog/browser-rum";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_PROMPT_EVENT,
  parseConsentChoice,
  readStoredConsent,
  requiresConsent,
} from "../lib/consent";
import {
  clearStoredDatadogContext,
  DD_CLIENT_TOKEN,
  DD_RUM_APPLICATION_ID,
  DD_RUM_REMOTE_CONFIGURATION_ID,
  DD_SERVICE,
  DD_SITE,
  IDENTIFY_EVENT,
  isIdentityExpired,
  parseVisitorIdentity,
} from "../lib/datadog";

type LogLevel = "debug" | "info" | "warn" | "error";

const ALLOWED_LOG_LEVELS = new Set<LogLevel>(["debug", "info", "warn", "error"]);

const ENV = process.env.NODE_ENV ?? "production";
const VERSION = process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0";
const PRODUCTION_ORIGIN = "https://ryanjrichards.io";
const TRACE_PROPAGATOR_TYPES: PropagatorType[] = ["tracecontext", "datadog"];
const REGION_CACHE_KEY = "analytics-consent-region";

const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign"] as const;

let rumInitialized = false;
let logsInitialized = false;
/** True only while the visitor allows analytics; actions and logs are dropped otherwise. */
let consentGranted = false;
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

/**
 * Sends an error that an error page (app/error.tsx or app/global-error.tsx) caught to Datadog RUM,
 * so it shows up in Error Tracking with the page it happened on. Only with analytics consent. This
 * reads module state rather than listening for an event, because global-error replaces the root
 * layout, which unmounts the DatadogRum component. Calls made before the SDK starts are buffered.
 */
export function reportCaughtError(error: unknown, boundary: "page" | "root") {
  if (!consentGranted) return;
  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : undefined;
  getRum()
    .then(({ datadogRum }) => {
      datadogRum.addError(error, { error_boundary: boundary, digest });
    })
    .catch(() => {});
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

/**
 * Tags events with the campaign in the landing URL. Global context is kept in local storage, so
 * tags from an earlier visit are removed first: a campaign describes only the visit it brought.
 */
function applyUtmContext(target: {
  setGlobalContextProperty: (key: string, value: string) => void;
  removeGlobalContextProperty: (key: string) => void;
}) {
  const params = new URLSearchParams(window.location.search);
  for (const key of UTM_PARAMS) {
    const value = params.get(key);
    if (value) {
      target.setGlobalContextProperty(key, value);
    } else {
      target.removeGlobalContextProperty(key);
    }
  }
}

/** Drops a stored identity that has outlived IDENTITY_TTL_MS. */
function expireStoredIdentity(target: { getUser: () => object; clearUser: () => void }) {
  const user = target.getUser() as { id?: unknown; identified_at?: unknown };
  if (user.id !== undefined && isIdentityExpired(user.identified_at, Date.now())) {
    target.clearUser();
  }
}

function browserTimeZone(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
}

/**
 * Whether this visitor is in a region where analytics need consent first. The answer is cached
 * for the browser session so /api/geo is called once per visit, not once per page.
 */
async function isConsentRegion(): Promise<boolean> {
  try {
    const cached = window.sessionStorage.getItem(REGION_CACHE_KEY);
    if (cached === "1" || cached === "0") return cached === "1";
  } catch {
    // Session storage unavailable: look the region up again.
  }

  let country: string | null = null;
  try {
    const res = await fetch("/api/geo", { cache: "no-store" });
    if (res.ok) {
      const body = (await res.json()) as { country?: unknown };
      country = typeof body.country === "string" ? body.country : null;
    }
  } catch {
    // Network error: fall back to the time zone below.
  }

  const needsConsent = requiresConsent(country, browserTimeZone());
  try {
    window.sessionStorage.setItem(REGION_CACHE_KEY, needsConsent ? "1" : "0");
  } catch {
    // Ignore: the lookup simply repeats on the next page.
  }
  return needsConsent;
}

function startObservability() {
  getRum()
    .then(({ datadogRum }) => {
      if (rumInitialized) {
        datadogRum.setTrackingConsent("granted");
        return;
      }
      rumInitialized = true;

      datadogRum.init({
        applicationId: DD_RUM_APPLICATION_ID,
        clientToken: DD_CLIENT_TOKEN,
        // Settings published in Datadog's Remote Configuration override the options below. The SDK
        // starts from its cached copy (local storage, key dd_rc_*) and refreshes it in the background
        // from sdk-configuration.browser-intake-datadoghq.com, which the CSP already allows.
        remoteConfiguration: { id: DD_RUM_REMOTE_CONFIGURATION_ID },
        site: DD_SITE,
        service: DD_SERVICE,
        env: ENV,
        version: VERSION,
        trackingConsent: "granted",
        sessionSampleRate: 100,
        // Replay copies the whole page after load, the largest main-thread cost on the homepage, so
        // only a sample of sessions is recorded. RUM itself still covers every session.
        sessionReplaySampleRate: 20,
        trackUserInteractions: true,
        trackResources: true,
        trackLongTasks: true,
        defaultPrivacyLevel: "mask-user-input",
        // Keeps the visitor's identity (once they use the contact form) and campaign tags across
        // pages and later visits, in local storage. Cleared when consent is withdrawn.
        storeContextsAcrossPages: true,
        allowedTracingUrls: getAllowedTracingUrls(),
      });

      applyUtmContext(datadogRum);
      expireStoredIdentity(datadogRum);
    })
    .catch(() => {});

  getLogs()
    .then(({ datadogLogs }) => {
      if (logsInitialized) {
        datadogLogs.setTrackingConsent("granted");
        return;
      }
      logsInitialized = true;

      datadogLogs.init({
        clientToken: DD_CLIENT_TOKEN,
        site: DD_SITE,
        service: DD_SERVICE,
        env: ENV,
        version: VERSION,
        trackingConsent: "granted",
        sessionSampleRate: 100,
        forwardErrorsToLogs: true,
        forwardConsoleLogs: ["error", "warn"],
        storeContextsAcrossPages: true,
      });

      applyUtmContext(datadogLogs);
      expireStoredIdentity(datadogLogs);
    })
    .catch(() => {});
}

/**
 * Forgets the visitor in this browser: the identity and campaign tags Datadog kept in local
 * storage, and the `_dd_s` cookie that holds the anonymous visitor ID linking their visits. The
 * SDK drops that ID itself when consent is withdrawn, but only on a page where it is running.
 */
function forgetStoredContext() {
  try {
    clearStoredDatadogContext(window.localStorage);
  } catch {
    // Local storage unavailable: nothing was stored.
  }
  document.cookie = "_dd_s=; Max-Age=0; Path=/; SameSite=Strict";
}

/** Stops collection on this page after the visitor withdraws consent, and forgets who they are. */
function stopObservability() {
  if (rumInitialized) {
    getRum()
      .then(({ datadogRum }) => {
        datadogRum.setTrackingConsent("not-granted");
        datadogRum.clearUser();
        forgetStoredContext();
      })
      .catch(() => {});
  }
  if (logsInitialized) {
    getLogs()
      .then(({ datadogLogs }) => {
        datadogLogs.setTrackingConsent("not-granted");
        datadogLogs.clearUser();
        forgetStoredContext();
      })
      .catch(() => {});
  }
  forgetStoredContext();
}

export default function DatadogRum() {
  useEffect(() => {
    if (ENV !== "production" && process.env.NEXT_PUBLIC_DD_ENABLE_DEV !== "true") {
      return;
    }

    let active = true;
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const initWhenIdle = () => {
      if (!active || !consentGranted) return;
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(
          () => {
            if (active && consentGranted) startObservability();
          },
          { timeout: 2500 }
        );
      } else {
        timeoutHandle = setTimeout(() => {
          if (active && consentGranted) startObservability();
        }, 0);
      }
    };

    const scheduleInit = () => {
      if (document.readyState === "complete") {
        initWhenIdle();
      } else {
        window.addEventListener("load", initWhenIdle, { once: true });
      }
    };

    // Data is collected only with consent: a stored choice wins; otherwise visitors outside the
    // consent region are measured by default and visitors inside it are asked first.
    const stored = readStoredConsent();
    if (stored) {
      consentGranted = stored === "granted";
      if (consentGranted) scheduleInit();
      else forgetStoredContext();
    } else {
      isConsentRegion()
        .then((needsConsent) => {
          if (!active) return;
          if (needsConsent) {
            window.dispatchEvent(new Event(CONSENT_PROMPT_EVENT));
          } else {
            consentGranted = true;
            scheduleInit();
          }
        })
        .catch(() => {});
    }

    const handleConsentChange = (event: Event) => {
      const choice = parseConsentChoice((event as CustomEvent<unknown>).detail);
      if (!choice) return;
      consentGranted = choice === "granted";
      if (consentGranted) {
        startObservability();
      } else {
        stopObservability();
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (!consentGranted) return;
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
      if (!consentGranted) return;
      const customEvent = event as CustomEvent<{
        name?: string;
        context?: Record<string, unknown>;
      }>;
      const actionName = customEvent.detail?.name;
      if (!actionName) return;

      const context = customEvent.detail?.context ?? {};
      getRum()
        .then(({ datadogRum }) => {
          datadogRum.addAction(actionName, context);
        })
        .catch(() => {});
    };

    // The contact form names the visitor after their message is delivered. Only with consent:
    // visitors who declined, or were never asked in a consent region, are never identified.
    const handleIdentify = (event: Event) => {
      if (!consentGranted) return;
      const identity = parseVisitorIdentity((event as CustomEvent<unknown>).detail);
      if (!identity) return;
      // Calls made before init are buffered by the SDK and applied once it starts.
      const user = { ...identity, identified_at: new Date().toISOString() };
      getRum()
        .then(({ datadogRum }) => datadogRum.setUser(user))
        .catch(() => {});
      getLogs()
        .then(({ datadogLogs }) => datadogLogs.setUser(user))
        .catch(() => {});
    };

    const handleCustomLog = (event: Event) => {
      if (!consentGranted) return;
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

    window.addEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
    document.addEventListener("click", handleClick);
    window.addEventListener("dd:rum-action", handleCustomAction);
    window.addEventListener(IDENTIFY_EVENT, handleIdentify);
    window.addEventListener("dd:log", handleCustomLog);

    return () => {
      active = false;
      window.removeEventListener("load", initWhenIdle);
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) {
        clearTimeout(timeoutHandle);
      }
      window.removeEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
      document.removeEventListener("click", handleClick);
      window.removeEventListener("dd:rum-action", handleCustomAction);
      window.removeEventListener(IDENTIFY_EVENT, handleIdentify);
      window.removeEventListener("dd:log", handleCustomLog);
    };
  }, []);

  return null;
}
