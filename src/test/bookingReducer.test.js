import { describe, expect, it } from "vitest";
import { initializeTimes, timesReducer } from "../booking/bookingReducer.js";

describe("booking reducer", () => {
  it("initializeTimes returns a non-empty list", () => {
    const times = initializeTimes("2099-12-31");
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  it("dateChanged updates times", () => {
    const a = initializeTimes("2099-12-30");
    const b = timesReducer(a, { type: "dateChanged", isoDate: "2099-12-31" });
    expect(b).not.toBe(a);
    expect(Array.isArray(b)).toBe(true);
    expect(b.length).toBeGreaterThan(0);
  });
});

