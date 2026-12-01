import { describe, expect, it } from "vitest";

// DEMO ONLY: do not merge. Used to show failing and flaky tests in DevGlimpse CI Analytics.
describe("devglimpse demo", () => {
  it("always fails (demo failing test)", () => {
    expect(1 + 1).toBe(3);
  });

  it("fails on the first CI attempt only (demo flaky test)", () => {
    expect(process.env.GITHUB_RUN_ATTEMPT).not.toBe("1");
  });
});
