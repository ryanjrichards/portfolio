import { Writable } from "node:stream";
import { describe, expect, it } from "vitest";
import { createLogger } from "../../app/lib/logger";

function capture() {
  const lines: string[] = [];
  const stream = new Writable({
    write(chunk, _encoding, callback) {
      lines.push(chunk.toString());
      callback();
    },
  });
  return { lines, stream };
}

describe("server logger", () => {
  it("writes one JSON line with Datadog's message and level attributes", () => {
    const { lines, stream } = capture();
    createLogger(stream).error({ http: { method: "GET" } }, "boom");

    expect(lines).toHaveLength(1);
    const entry = JSON.parse(lines[0]);
    expect(entry.message).toBe("boom");
    expect(entry.level).toBe("error");
    expect(entry.http).toEqual({ method: "GET" });
    expect(new Date(entry.time).toISOString()).toBe(entry.time);
  });
});
