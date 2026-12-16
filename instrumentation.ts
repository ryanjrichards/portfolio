import type { Instrumentation } from "next";

/**
 * Logs every server error (Server Components, Route Handlers, Server Actions) as a JSON line. It
 * runs inside the request's span, so dd-trace adds the trace id and the log shows up on the APM
 * trace, and the trace links back to it.
 */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { logger } = await import("./app/lib/logger");

  const error = err instanceof Error ? err : new Error(String(err));
  const digest =
    typeof err === "object" && err !== null && "digest" in err ? String(err.digest) : undefined;

  logger.error(
    {
      // Datadog's standard error attributes, so Error Tracking groups these logs.
      error: { kind: error.name, message: error.message, stack: error.stack },
      digest,
      http: { method: request.method, url_details: { path: request.path } },
      next: {
        router_kind: context.routerKind,
        route_path: context.routePath,
        route_type: context.routeType,
        render_source: context.renderSource,
        revalidate_reason: context.revalidateReason,
      },
    },
    error.message
  );
};
