import path from "node:path";

export { findRepoRoot } from "@webpresso/app-config/repo-root";

export function workerWranglerArgs(root: string, ...args: string[]): string[] {
  return ["run", "--cwd", path.join(root, "apps", "workers"), "wrangler", ...args];
}

export function buildChildEnv(
  root: string,
  env: NodeJS.ProcessEnv = process.env,
): NodeJS.ProcessEnv {
  const localBin = path.join(root, "node_modules", ".bin");
  const nextPath = env.PATH ? `${localBin}:${env.PATH}` : localBin;
  return {
    ...env,
    PATH: nextPath,
  };
}
