import pino, { type DestinationStream, type Logger } from "pino";

/**
 * Server-side JSON logger. dd-trace (preloaded with DD_LOGS_INJECTION=true) hooks pino and adds
 * `dd.trace_id`, `dd.span_id`, `dd.service`, `dd.env` and `dd.version` to every line written while
 * a span is active, so Datadog links each log to its APM trace. pino must stay in
 * serverExternalPackages (next.config.ts): if Next.js bundled it, dd-trace could not hook it.
 *
 * Lines go to stdout as JSON; the Agent tails them through the container's
 * `com.datadoghq.ad.logs` label (source:nodejs), which parses JSON and remaps the trace id.
 */
export function createLogger(destination?: DestinationStream): Logger {
  return pino(
    {
      // Datadog reads `message` and `status`-like `level` labels without extra pipeline rules.
      messageKey: "message",
      formatters: {
        level: (label) => ({ level: label }),
      },
      timestamp: pino.stdTimeFunctions.isoTime,
      level: process.env.LOG_LEVEL || "info",
    },
    destination
  );
}

export const logger = createLogger();
