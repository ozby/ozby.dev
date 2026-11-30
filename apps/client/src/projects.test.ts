import { describe, expect, it } from "vitest";

import { projects } from "./projects";

describe("projects", () => {
  it("links only Webpresso", () => {
    expect(projects.map((project) => project.slug)).toEqual(["webpresso"]);
    expect(projects[0]?.url).toBe("https://webpresso.ai");
  });
});
