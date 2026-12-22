import type { ToolCallRecord } from "./observability";
import type { AuthorizationRecord } from "./signup-log";

/**
 * Usage counts for self-hosted servers, kept in Workers Analytics Engine.
 * Users appear only as the keyed pseudonym from telemetry-user.ts. Names,
 * emails, IP addresses, tool arguments and diary data are never recorded.
 *
 * Columns: index1 user, blob1 event, blob2 assistant, blob3 tool or sign-in
 * status, blob4 outcome, blob5 error kind, double1 duration in ms.
 */
export function recordToolCall(usage: AnalyticsEngineDataset | undefined, record: ToolCallRecord): void {
  write(usage, {
    indexes: [record.userId ?? "unknown"],
    blobs: ["tool_call", record.platform ?? "unknown", record.tool, record.outcome, record.errorKind ?? ""],
    doubles: [Math.round(record.durationMs)],
  });
}

export function recordSignIn(usage: AnalyticsEngineDataset | undefined, record: AuthorizationRecord): void {
  write(usage, {
    indexes: [record.userId ?? "unknown"],
    blobs: ["sign_in", record.platform, record.status, "success", ""],
    doubles: [0],
  });
}

function write(usage: AnalyticsEngineDataset | undefined, point: AnalyticsEngineDataPoint): void {
  try {
    usage?.writeDataPoint(point);
  } catch {
    // Analytics must never affect a request.
  }
}
