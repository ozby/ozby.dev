import type { Project } from "./lib/types";

export type { Project };

export const projects: readonly Project[] = [
  {
    slug: "webpresso",
    name: "Webpresso",
    summary:
      "Desktop workspace and CLI harness for coding agents. Repo-local architecture rules, blueprint specs, secret isolation, and pre-merge verification across Claude Code, Codex, and OpenCode.",
    url: "https://webpresso.ai",
    tech: ["TypeScript", "Bun", "MCP", "Cloudflare Workers", "Vitest"],
    why: "Coding agents move fast when a repository enforces clear boundaries, and drift quickly when it does not. Webpresso gives engineering teams a single local harness (wp CLI, MCP tools, blueprint specs, secret isolation, and pre-merge verification gates) that behaves consistently across Claude Code, Codex, and OpenCode.",
  },
] as const;
