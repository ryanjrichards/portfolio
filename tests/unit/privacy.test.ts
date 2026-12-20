import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "../../app/api/geo/route";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_STORAGE_KEY,
  readStoredConsent,
  storeConsent,
} from "../../app/lib/consent";
import { parseVisitorIdentity } from "../../app/lib/datadog";

// Rules found with the CoreStory business-rules-extraction playbook that had no test.

describe("/api/geo", () => {
  const geo = (headers: Record<string, string> = {}) =>
    GET(new Request("https://ryanjrichards.io/api/geo", { headers }));

  it("reports Cloudflare's country, trimmed and uppercased", async () => {
    expect(await (await geo({ "cf-ipcountry": " de " })).json()).toEqual({ country: "DE" });
  });

  it("reports no country when the header is missing or empty", async () => {
    expect(await (await geo()).json()).toEqual({ country: null });
    expect(await (await geo({ "cf-ipcountry": "  " })).json()).toEqual({ country: null });
  });

  it("is never cached by the browser or by Cloudflare, since it differs per visitor", () => {
    const res = geo({ "cf-ipcountry": "US" });
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("cdn-cache-control")).toBe("no-store");
  });
});

describe("consent storage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function stubWindow(storage: Partial<Storage>) {
    const events: Array<{ type: string; detail: unknown }> = [];
    vi.stubGlobal("window", {
      localStorage: storage,
      dispatchEvent: (event: Event) => {
        events.push({ type: event.type, detail: (event as CustomEvent).detail });
        return true;
      },
    });
    return events;
  }

  const blocked = () => {
    throw new DOMException("blocked", "SecurityError");
  };

  it("still applies a choice for this page when storage is blocked", () => {
    const events = stubWindow({ setItem: blocked, getItem: blocked });
    storeConsent("denied");
    expect(events).toEqual([{ type: CONSENT_CHANGE_EVENT, detail: "denied" }]);
    expect(readStoredConsent()).toBeNull();
  });

  it("stores the choice and announces it", () => {
    const store = new Map<string, string>();
    const events = stubWindow({
      setItem: (key: string, value: string) => void store.set(key, value),
      getItem: (key: string) => store.get(key) ?? null,
    });
    storeConsent("granted");
    expect(store.get(CONSENT_STORAGE_KEY)).toBe("granted");
    expect(events).toEqual([{ type: CONSENT_CHANGE_EVENT, detail: "granted" }]);
    expect(readStoredConsent()).toBe("granted");
  });

  it("ignores a stored value that is not a choice", () => {
    stubWindow({ getItem: () => "yes" });
    expect(readStoredConsent()).toBeNull();
  });
});

describe("parseVisitorIdentity limits", () => {
  const id = "a".repeat(64);
  const email = (length: number) => `${"j".repeat(length - "@example.com".length)}@example.com`;

  it("accepts a 200-character name and a 254-character email", () => {
    expect(parseVisitorIdentity({ id, name: "x".repeat(200), email: email(254) })).not.toBeNull();
  });

  it("rejects a 255-character email", () => {
    expect(parseVisitorIdentity({ id, name: "Jane", email: email(255) })).toBeNull();
  });

  it("rejects an id that is not lowercase SHA-256 hex", () => {
    expect(parseVisitorIdentity({ id: "A".repeat(64), name: "Jane", email: "jane@example.com" })).toBeNull();
    expect(parseVisitorIdentity({ id: "a".repeat(63), name: "Jane", email: "jane@example.com" })).toBeNull();
  });
});
