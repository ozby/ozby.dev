import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { posts } from "#lib/posts";
import { Nav } from "./Nav";

describe("Nav", () => {
  it("renders ozby.dev, GitHub, and LinkedIn without /writing when no posts exist", () => {
    const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Nav)));

    expect(html).toContain("ozby");
    expect(html).toContain(".dev");
    expect(html).toContain("https://github.com/ozby");
    expect(html).toContain("https://linkedin.com/in/ozberk-ercin/");
    expect(html).not.toContain(":~$");
    expect(posts).toHaveLength(0);
    expect(html).not.toContain('href="/writing"');
  });
});
