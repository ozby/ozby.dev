import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { Home } from "./Home";

describe("Home", () => {
  it("renders builder-first product, growth, and infrastructure positioning without shell cosplay or em-dashes", () => {
    const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Home)));

    const role = "Builder · Product, Growth &amp; Infrastructure";
    const intro =
      "Builder and problem solver first. Backend, frontend, mobile, or infrastructure engineer when needed.";
    expect(html).toContain(`<p class="hero-kicker">${role} · Berlin</p>`);
    expect(html).not.toContain('class="hero-meta"');
    expect(html).toContain("From Geocities in 1999 to Agent Harnesses in 2026");
    expect(html).toContain(
      `${intro} Over 20 years I have taken products from first commit to production`,
    );
    expect(html).not.toContain("blank repo");

    expect(html).toContain("0-to-1 Product Engineering");
    expect(html).toContain("Growth, Search &amp; Experimentation");
    expect(html).toContain("Cloud &amp; Infrastructure");

    for (const term of [
      "Solr",
      "Elasticsearch",
      "Hadoop",
      "Hive",
      "Hue",
      "Azkaban",
      "Flink",
      "Temporal",
      "Tailscale",
      "WireGuard",
      "least-privilege access",
    ]) {
      expect(html).toContain(term);
    }

    expect(html).toContain("traffic-experimentation frameworks");
    expect(html).not.toContain("traffic routing");
    expect(html).toContain("Webpresso");
    expect(html).toContain("https://webpresso.ai");
    expect(html).not.toContain('class="project-name"><span class="only-dark">webpresso.ai</span>');

    expect(html).toContain('<span class="career-role">Builder</span>');
    for (const company of [
      "ResearchGate",
      "Breakthrough Health",
      "Mymee · Head of Engineering",
      "SevenSenders",
      "GetYourGuide",
    ]) {
      expect(html).toContain(company);
    }

    const indexHtml = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
    expect(indexHtml).toContain(`<title>Özberk Erçin · ${role}</title>`);
    expect(indexHtml).toContain(`content="Özberk Erçin · ${role}"`);
    expect(indexHtml).toContain(`content="Özberk Erçin. ${intro} Over 20 years shipping`);
    expect(indexHtml).toContain(
      `content="${intro} 0-to-1 products, growth, and infrastructure in Berlin."`,
    );

    expect(html).toContain("https://linkedin.com/in/ozberk-ercin/");
    expect(html).not.toContain("$ ls");
    expect(html).not.toContain("$ tail");
    expect(html).not.toContain(":~$");
    expect(html).not.toContain("—");
  });
});
