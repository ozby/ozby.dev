import type { Project } from "./lib/types";

export type { Project };

export const projects: readonly Project[] = [
  {
    slug: "webpresso",
    name: "Webpresso",
    summary:
      "Desktop app and CLI for coding agents. Keeps AI-assisted development grounded in repo specs, tests, secret safety, and pre-merge checks across Claude Code, Codex, and OpenCode.",
    url: "https://webpresso.ai",
    tech: ["TypeScript", "Bun", "MCP", "Cloudflare Workers", "Vitest"],
    why: "Coding agents move fast when a project has clear structure and tests, and drift quickly when it does not. Webpresso packages a desktop workspace, the wp CLI, MCP tools, blueprint specs, and pre-merge verification into one local workflow across Claude Code, Codex, and OpenCode.",
  },
] as const;
