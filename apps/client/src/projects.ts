import type { Project } from "./lib/types";

export type { Project };

export const projects: readonly Project[] = [
  {
    slug: "webpresso",
    name: "Webpresso",
    summary: "webpresso.ai",
    url: "https://webpresso.ai",
    tech: [],
    why: "",
  },
] as const;
