import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));

function readRepoFile(path: string): string {
  return readFileSync(join(repoRoot, path), "utf8");
}

/**
 * Pins the CI hook-materialization contract.
 *
 * The `wp audit guardrails > agents` audit requires the managed agent
 * surface contract to stay in sync with current repo policy.
 *
 * These assertions fail against the stale `--restore-hooks` variant and against
 * partial setup invocations, so the CI contract stays aligned with the actual
 * guardrail surface.
 */
describe("ozby-dev CI governance contract", () => {
  it("exposes a single branch-protection-facing wp-check job that runs the full wp quality gate", () => {
    const ci = readRepoFile(".github/workflows/ci.yml");

    expect(ci).toContain("wp-check:");
    expect(ci).toContain("name: wp-check");
    expect(ci).toContain("wp audit hook-vendor-drift");
    expect(ci).toContain("wp audit harness-surfaces");
    expect(ci).toContain("wp audit architecture-drift --root .");
    expect(ci).toContain("wp lint");
    expect(ci).toContain("wp typecheck");
    expect(ci).toContain("vp run test");
    expect(ci).toContain("wp audit blueprint-lifecycle");
    expect(ci).toContain("wp test --mutation");
    expect(ci).not.toContain("wp test --affected");
    expect(ci).toContain("!startsWith(github.event.head_commit.message, 'Version Packages')");
  });

  it("uses pinned global Webpresso CLIs while keeping install-time setup scripts disabled in CI", () => {
    const ci = readRepoFile(".github/workflows/ci.yml");
    const security = readRepoFile(".github/workflows/security-scan.yml");
    const preview = readRepoFile(".github/workflows/deploy-preview.yml");
    const harness = readRepoFile(".github/workflows/harness-gate.yml");
    const release = readRepoFile(".github/workflows/release.yml");

    expect(ci).toContain("voidzero-dev/setup-vp@");
    expect(ci).toContain("webpresso/github-actions/.github/actions/setup-wp@");
    expect(ci).toContain("Check workflow action pins");
    expect(ci).not.toContain("agent-kit@latest");
    expect(ci).not.toContain("AGENT_KIT_VERSION");
    expect(ci).not.toContain("VITE_PLUS_VERSION");
    expect(ci).not.toMatch(/(?<!p)npm\b/u);
    expect(ci).toContain("vp install --frozen-lockfile --ignore-scripts");
    expect(ci).not.toContain("\n      - run: wp setup");
    expect(ci).not.toContain("git checkout -- package.json .gitignore AGENTS.md");
    expect(ci).not.toContain(
      "rm -f scripts/check-no-dev-vars.ts scripts/audit-secret-provider-quarantine.ts",
    );
    expect(ci).toContain("vp install --frozen-lockfile --ignore-scripts");
    expect(security).toContain("vp install --frozen-lockfile --ignore-scripts");
    expect(preview).toContain("vp install --frozen-lockfile --ignore-scripts");
    expect(harness).toContain("vp install --frozen-lockfile --ignore-scripts");
    expect(release).toContain("vp install --frozen-lockfile --ignore-scripts");

    const pkg = JSON.parse(readRepoFile("package.json")) as {
      scripts: Record<string, string>;
    };
    expect(pkg.scripts["setup:agent"]).toBe("wp setup");
    expect(pkg.scripts.postinstall).toBeUndefined();
  });

  it("skips heavy version-automation preview and security workflows on changeset release PRs", () => {
    const preview = readRepoFile(".github/workflows/deploy-preview.yml");
    const security = readRepoFile(".github/workflows/security-scan.yml");

    expect(preview).toContain("github.event.pull_request.head.ref != 'changeset-release/main'");
    expect(security).toContain("github.event.pull_request.head.ref != 'changeset-release/main'");
  });

  it("hands off Version Packages PRs via GitHub App token and Webpresso Merge Queue without auto-merge PATs", () => {
    const release = readRepoFile(".github/workflows/release.yml");

    expect(release).not.toContain("workflow_dispatch:");
    expect(release).toContain("cancel-in-progress: false");
    expect(release).toContain(
      "uses: webpresso/github-actions/.github/workflows/changesets-release.yml@dc1c6dffb15480eca28846bf27370105d345511f",
    );
    expect(release).toContain("github_app_id: ${{ vars.MERGE_QUEUE_GH_APP_ID }}");
    expect(release).toContain('merge_queue_url: "https://merge-queue.webpresso.ai"');
    expect(release).toContain("github_app_private_key: ${{ secrets.MERGE_QUEUE_GH_APP_PRIVATE_KEY }}");
    expect(release).toContain("merge_queue_token: ${{ secrets.MERGE_QUEUE_ADMIN_TOKEN }}");
    expect(release).not.toContain("auto-merge-release-pr:");
    expect(release).not.toContain("secrets.RELEASE_AUTOMATION_TOKEN");

    const mq = JSON.parse(readRepoFile(".webpresso/merge-queue.json")) as {
      repoId: number;
      requiredChecks: string[];
    };
    expect(mq.repoId).toBe(1256929933);
    expect(mq.requiredChecks).toEqual(["wp-check"]);
  });
});
