import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { Home } from "./Home";

describe("Home", () => {
  it("renders principal platform & infrastructure positioning without shell cosplay or em-dashes", () => {
    const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Home)));

    expect(html).toContain("Principal Platform &amp; Infrastructure Engineer");
    expect(html).toContain("LLM &amp; Agent Infrastructure");
    expect(html).toContain("Cloud &amp; Kubernetes Platforms");
    expect(html).toContain("Data &amp; Product Systems");
    expect(html).toContain("Webpresso");
    expect(html).toContain("https://webpresso.ai");
    expect(html).not.toContain('class="project-name"><span class="only-dark">webpresso.ai</span>');

    for (const company of [
      "ResearchGate",
      "Breakthrough Health",
      "Mymee",
      "SevenSenders",
      "GetYourGuide",
    ]) {
      expect(html).toContain(company);
    }

    expect(html).toContain("https://linkedin.com/in/ozberk-ercin/");
    expect(html).not.toContain("$ ls");
    expect(html).not.toContain("$ tail");
    expect(html).not.toContain(":~$");
    expect(html).not.toContain("—");
  });
});
