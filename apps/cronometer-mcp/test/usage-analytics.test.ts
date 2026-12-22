import { expect, it, vi } from "vitest";

import { recordSignIn, recordToolCall } from "../src/usage-analytics";

const call = {
  tool: "get_food_log",
  outcome: "success" as const,
  durationMs: 12.4,
  endTimeMs: 0,
  argKeys: "date",
  userId: "pseudonym",
  platform: "other",
  userAgent: "secret-agent/1.0",
};

it("records a tool call without arguments or the raw user agent", () => {
  const writeDataPoint = vi.fn();
  recordToolCall({ writeDataPoint }, call);
  expect(writeDataPoint).toHaveBeenCalledExactlyOnceWith({
    indexes: ["pseudonym"],
    blobs: ["tool_call", "other", "get_food_log", "success", ""],
    doubles: [12],
  });
});

it("records a sign-in", () => {
  const writeDataPoint = vi.fn();
  recordSignIn({ writeDataPoint }, { status: "new", platform: "claude", timeMs: 0 });
  expect(writeDataPoint).toHaveBeenCalledExactlyOnceWith({
    indexes: ["unknown"],
    blobs: ["sign_in", "claude", "new", "success", ""],
    doubles: [0],
  });
});

it("never fails a request", () => {
  const writeDataPoint = vi.fn(() => {
    throw new Error("unavailable");
  });
  expect(() => recordToolCall({ writeDataPoint }, call)).not.toThrow();
  expect(() => recordToolCall(undefined, call)).not.toThrow();
});
