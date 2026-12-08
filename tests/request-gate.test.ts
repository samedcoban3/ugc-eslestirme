import { describe, expect, it } from "vitest";
import { createRequestGate } from "@/lib/request-gate";

describe("createRequestGate", () => {
  it("treats only the latest request as current", () => {
    const gate = createRequestGate();
    const first = gate.next();
    const second = gate.next();
    expect(gate.isCurrent(first)).toBe(false);
    expect(gate.isCurrent(second)).toBe(true);
  });

  it("aborts the previous request's signal when a new one starts", () => {
    const gate = createRequestGate();
    const first = gate.next();
    expect(first.signal.aborted).toBe(false);
    gate.next();
    expect(first.signal.aborted).toBe(true);
  });
});
