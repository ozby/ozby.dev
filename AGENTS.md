<!-- >>> managed by webpresso (operating-contract) -->

# Operating Contract

## Setup after clone

```bash
vp install && wp run setup:agent
```

Run it in every fresh worktree before the first commit; `wp worktree new` hydrates deps itself.

The Webpresso catalog is the source of truth for generated agent surfaces; `wp`
owns the end-user command surface.

- Host CLIs (`codex`, `claude`, `opencode`, `agy`) live on `PATH`; add-on: `wp install oh-my opencode` (`openagent`); WP scopes use `wp update`.
- `wp setup` repairs the managed `.gitignore` block for regenerated surfaces.
- Keep `@webpresso/app-config` as the only local Webpresso config package.
- `.agent/rules/` is authoritative policy: read the rule matching your task.
- Track instruction sources; ignore other generated/runtime surfaces (`.agents/`, `.antigravity/`, `.codex/`, `.gemini/`, `.opencode/`).
- Keep the generated default `AGENTS.md` under 8 KB.

Codex routing instruction surface:
<wp_instruction_surface host="codex" artifact="AGENTS.md" source="wp_routing">
<host_contract>
<native_tool_families>blueprint, investigation, quality, pr-workflow, release, review, session-memory, tool-discovery, ui, worktree, ultragoal, worker</native_tool_families>
<stdout_noop>No-op hooks write {} on stdout; durable guidance belongs in AGENTS.md.</stdout_noop>
<lifecycle_notes>
<note>Codex reads repository instruction files for durable guidance.</note>
<note>Unsupported managed lifecycle names are documented in the host capability matrix, not emulated here.</note>
</lifecycle_notes>
<public_support>Public support: first-class Codex instruction artifact.</public_support>
</host_contract>
</wp_instruction_surface>

## Plan

Use blueprints for non-trivial work. Keep specs, tasks, dependencies, checks,
and acceptance criteria current in [`blueprints/`](./blueprints/)
lifecycle directories.

For non-trivial changes, create and start a blueprint before edits. Never edit
`main`. Non-`*.md` PRs need one unless `Blueprint-exempt: <reason>` or Dependabot-only.

Use `wp ultragoal` and `wp worktree`; never use a repo-local launcher as the normal command surface.

Catalog-owned surfaces:

- `.agent/commands/` — slash-command sources
- `.agent/skills/` — generated/projected skills; edit the catalog, not generated copies

## Implement

- Command routing is `wp`, then `vp`, then `pnpm`; use each only when the prior facade has no equivalent.
- Prefer repo scripts/wrappers over ad-hoc commands.
- Repo hook/tool denial: switch to the named facade/lifecycle; do not retry raw.
- Reuse nearby patterns; apply DRY, SOLID, YAGNI, and KISS.
- No hardcoded relative paths in executable code or config; derive from an explicit absolute anchor.
- Prefer the exact native MCP route when one exists; otherwise use the matching
  `wp` command.
- Legacy-removal work deletes obsolete implementation, prose, fixtures, and
  assertions. Update positive authority and expected-output contracts; do not
  add negative tests or permanent audits for newly added behavior or retired
  tokens. Prefer net deletion across affected implementation, test, and
  instruction files.

Hook invariant: global hooks use the canonical contract; skill hooks never enter
host settings. Bound hot paths; never raise timeouts or hide work asynchronously.

## Verify

Run bounded affected typecheck, lint, format, tests, policy and blueprint checks. Delegate full checks to verified CI; run `wp sync --check` after catalog edits. Fix blockers.

## Communicate

Explain rationale, tradeoffs, and verification. Commit, push and open PRs without asking (`land-policy` § Ship finished work); if a merge queue/bot is configured (Mergify, GitHub, Graphite, Aviator, Trunk, Kodiak, bors), enqueue via its label/command rather than direct merge or auto-merge. Prefill model disclosure, `Review artifact/verdict`, and `wp session-info`, or `Review-skip: SKIP <specific reason>` / `Session-skip: SKIP <reason>`.

<!-- <<< managed by webpresso (operating-contract) -->

<!-- >>> user-owned (repo-customizations) -->

## Repo-specific customizations

Command routing is a hard invariant: prefer `wp`, then `vp`, then `pnpm`.
Use `vp` only when `wp` has no equivalent, and raw `pnpm` only when neither
facade can perform the operation. All documentation, instructions, scripts,
and workflow examples must follow this hierarchy without exception.

<!-- <<< user-owned (repo-customizations) -->

<!-- >>> managed by webpresso (planning-and-release) -->

## Safety boundaries

- Do not commit secrets or credentials.
- Do not persist secret files (`.env*`, `.dev.vars*`).
- Use `wp secrets doctor`/`wp secrets run` for secret-scoped commands.
- Keep secret/path checks on shared audit surfaces when available.
- Do not commit agent surfaces (`.agent/`, `.agents/`, `.cursor/`, `.codex/`, `.opencode/`).
- Do not hand-edit generated or derived surfaces; edit the catalog in webpresso/app.
- Do not push directly to `main`; use PRs and keep CI green.
- Do not bypass hooks or verification gates.
- Treat publishable tarballs as public disclosure surfaces.
- Surface conflicts between this file and deeper repo instructions instead of silently ignoring either.

## Durable planning surface

- Materialized by setup: blueprint lifecycle directories under `blueprints/`; put PRDs/tests beside them.
- Generated on demand (not created by setup): boundary contracts at `.agent/planning/contracts/`, state at `.agent/planning/state/`, notes at `.agent/planning/notepad.md`, memory at `.agent/planning/project-memory.json`.
- Update boundary contracts before claiming readiness when ownership, build boundaries, or package consumption changes.

## Releases

Release-visible package changes use Changesets. Default to `patch`; do not
bump versions or publish locally.

```bash
wp run changeset:status
```

Protocol: `.agent/rules/changeset-release.md`

## Package conventions

- No `../` parent-relative imports — use workspace deps + subpath exports.
- No `.mjs` source files — write `.ts`.
- Use `wp` > `vp` > `pnpm`; no `npm install`/`npx` setup guidance.
- All packages: `"type": "module"`.

Full details: `.agent/rules/package-conventions.md`

## Repository map

- `@ozby-dev/client` — `apps/client`
- `@ozby-dev/infra` — `infra`
- `@ozby-dev/workers` — `apps/workers`
- `ozby-dev` — `.`

## Tech stack

- Playwright
- TypeScript
- Vitest

<!-- <<< managed by webpresso (planning-and-release) -->

<!-- >>> user-owned (escalation-map) -->

## Escalation map

{{TODO: populate escalation map — who to ping for which subsystem.}}

<!-- <<< user-owned (escalation-map) -->
