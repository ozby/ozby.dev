import { describe, expect, it } from "vitest";

import { projects } from "./projects";

describe("projects", () => {
  it("defines Webpresso with real summary, tech stack, and overview copy", () => {
    expect(projects.map((project) => project.slug)).toEqual(["webpresso"]);
    const webpresso = projects[0];
    expect(webpresso?.url).toBe("https://webpresso.ai");
    expect(webpresso?.summary).not.toBe("webpresso.ai");
    expect(webpresso?.summary.trim().length).toBeGreaterThan(20);
    expect(webpresso?.tech.length).toBeGreaterThan(0);
    expect(webpresso?.why.trim().length).toBeGreaterThan(20);
    expect(webpresso?.summary).not.toContain("—");
    expect(webpresso?.why).not.toContain("—");
  });
});
