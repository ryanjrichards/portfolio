import { describe, expect, it } from "vitest";
import {
  clearStoredDatadogContext,
  IDENTITY_TTL_MS,
  isIdentityExpired,
  parseVisitorIdentity,
  userIdFromEmail,
} from "../../app/lib/datadog";

const ID = "a".repeat(64);

describe("userIdFromEmail", () => {
  it("is the SHA-256 hex of the lowercased, trimmed email", async () => {
    // printf 'jane@example.com' | shasum -a 256
    expect(await userIdFromEmail("  Jane@Example.com ")).toBe(
      "8c87b489ce35cf2e2f39f80e282cb2e804932a56a213983eeeb428407d43b52d"
    );
  });

  it("gives different visitors different ids", async () => {
    expect(await userIdFromEmail("a@example.com")).not.toBe(await userIdFromEmail("b@example.com"));
  });
});

describe("parseVisitorIdentity", () => {
  it("accepts a well-formed identity and normalizes it", () => {
    expect(parseVisitorIdentity({ id: ID, name: " Jane Smith ", email: " Jane@Example.com" })).toEqual({
      id: ID,
      name: "Jane Smith",
      email: "jane@example.com",
    });
  });

  it("rejects anything else", () => {
    for (const detail of [
      null,
      "jane@example.com",
      { id: "jane@example.com", name: "Jane", email: "jane@example.com" },
      { id: ID, name: "", email: "jane@example.com" },
      { id: ID, name: "Jane", email: "not-an-email" },
      { id: ID, name: "x".repeat(201), email: "jane@example.com" },
      { id: ID, name: "Jane" },
    ]) {
      expect(parseVisitorIdentity(detail)).toBeNull();
    }
  });
});

describe("clearStoredDatadogContext", () => {
  it("removes only Datadog's stored context keys", () => {
    const store = new Map([
      ["_dd_c_rum_1", '{"email":"jane@example.com"}'],
      ["_dd_c_rum_2", '{"utm_source":"linkedin"}'],
      ["_dd_c_logs_1", "{}"],
      ["analytics-consent", "denied"],
      ["theme", "dark"],
    ]);
    const storage = {
      get length() {
        return store.size;
      },
      key: (i: number) => [...store.keys()][i] ?? null,
      removeItem: (key: string) => void store.delete(key),
    };
    clearStoredDatadogContext(storage);
    expect([...store.keys()]).toEqual(["analytics-consent", "theme"]);
  });
});

describe("isIdentityExpired", () => {
  const now = Date.parse("2026-12-16T12:00:00Z");

  it("keeps an identity inside the time limit", () => {
    expect(isIdentityExpired("2026-12-01T12:00:00Z", now)).toBe(false);
    expect(isIdentityExpired(new Date(now - IDENTITY_TTL_MS).toISOString(), now)).toBe(false);
  });

  it("drops one past the limit, or without a readable date", () => {
    expect(isIdentityExpired(new Date(now - IDENTITY_TTL_MS - 1).toISOString(), now)).toBe(true);
    expect(isIdentityExpired(undefined, now)).toBe(true);
    expect(isIdentityExpired("yesterday", now)).toBe(true);
  });
});
