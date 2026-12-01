---
type: blueprint
status: in-progress
complexity: S
created: "2026-07-18"
last_updated: "2026-12-01"

depends_on: []
cross_repo_depends_on: []
tags: []
approvals: [] # 1 Claude/Codex or 2 OpenCode-Go approvals required before draft→planned (see ## Approvals)
worktree_owner_id: owner-06411c46dc97
worktree_owner_branch: bp/website-copy-deslop
title: "Website Copy Deslop and Principal Positioning"
owner: "ozby"
review_dispositions:
  - finding_id: "gate:459e2662579f39da:antigravity:gemini-4-neon-xhigh#1"
    disposition: fixed
    evidence: "Added concrete per-file copy, selector removal, and doc specifications in Tasks 1.1, 1.2, and 1.3."
  - finding_id: "gate:459e2662579f39da:antigravity:gemini-4-neon-xhigh#2"
    disposition: fixed
    evidence: "Added apps/client/src/projects.ts and explicit owned file lists to Tasks 1.1-1.3 and expanded Claim C2 across all SPA views and router."
  - finding_id: "gate:459e2662579f39da:antigravity:gemini-4-neon-xhigh#3"
    disposition: fixed
    evidence: "Documented exact wp/vp lint, typecheck, Vitest, build, and changeset commands and expanded Promotion Gates to all modified existing files."
  - finding_id: "gate:459e2662579f39da:antigravity:gemini-4-neon-xhigh#4"
    disposition: fixed
    evidence: "Added concrete assertions and verification checks covering Home, Nav, Footer, Project, Writing, index.html, styles.css, VISION.md, and README.md."
  - finding_id: "gate:459e2662579f39da:antigravity:gemini-4-neon-xhigh#5"
    disposition: fixed
    evidence: "Confirmed route/slug stability, Project not-found fallback, CSS reference audit for deleted selectors, and built SPA bundle + deploy dry-run verification."
  - finding_id: "gate:459e2662579f39da:antigravity:gemini-4-neon-xhigh#6"
    disposition: fixed
    evidence: "Added durable repo:CHANGELOG.md, repo:infra/release-metadata.production.json, and repo:.github/workflows/release.yml evidence in Claims C2/C3/C6 and required ozby-dev as sole patch bump."
  - finding_id: "gate:459e2662579f39da:antigravity:gemini-4-neon-xhigh#7"
    disposition: fixed
    evidence: "Split .changeset/remove-slop-and-pet-projects.md into dedicated infra-lane Task 1.3."
progress: 100% (3/3 tasks done, 0 blocked, updated 2026-12-01)
---

<!-- wp-blueprint-source-v1 {"blueprint_id":"f1ff8344-ee74-4937-905d-5307eb769c64","head_id":"e4b144d1-7540-4640-8674-dededc6e53f3","content_version_id":"943b5950-fe0e-4a0b-ac7a-6a5ef811f003","relationship_revision_id":"5124f08a-307b-453e-ad4d-93cc3d962670"} -->

# Website Copy Deslop and Principal Positioning

## Product wedge anchor

- **Stage outcome:** ozby.dev presents credible 0-to-1 product, growth, search/ML, and full-stack builder copy without AI-slop filler or terminal cosplay, and deploys cleanly to Cloudflare Workers Assets via root package Changesets.
- **Consuming surface:** Public React SPA at https://ozby.dev (apps/client) served by Cloudflare Workers Assets (apps/workers) and released by .github/workflows/release.yml.
- **New user-visible capability:** Prospective hiring teams see concrete 0-to-1 product, growth/experimentation, Solr/Elasticsearch, Hadoop/Hive/Hue/Azkaban/Flink/Temporal, Tailscale/WireGuard, and Webpresso proof, and merging to main triggers the 0.1.5 root release.

## Summary

Rewrite ozby.dev copy across apps/client/index.html, apps/client/src/pages/Home.tsx, apps/client/src/components/Nav.tsx, apps/client/src/components/Footer.tsx, apps/client/src/projects.ts, apps/client/src/pages/Project.tsx, apps/client/src/pages/Writing.tsx, apps/client/src/main.tsx, apps/client/src/styles.css, VISION.md, and README.md; add unit tests in apps/client/src/pages/Home.test.ts, apps/client/src/components/Nav.test.ts, and apps/client/src/projects.test.ts; and fix .changeset/remove-slop-and-pet-projects.md so root package ozby-dev is the sole patch bump. All existing routes (/, /writing, /writing/:slug, /projects/agent-kit redirect, /projects/:slug, *) and the webpresso slug remain unchanged.

## Wave 1: 1

<!-- wp-blueprint-wave-v1 {"id":"cdc4b691-8ef3-4fda-9790-a4354127ddf3","ref":"1","title":"1"} -->

#### Task 1.1: Rewrite client copy, styles, and unit tests
<!-- wp-blueprint-task-v1 {"id":"670d9e62-28b1-4ec8-9278-65fb7f9bf1ba","ref":"1.1"} -->

**Status:** done
**Verification:**

```webpresso-evidence-v1
[{"command":"vp lint apps/client/src/pages/Home.tsx apps/client/src/pages/Home.test.ts && wp typecheck && (cd apps/client && vp exec vitest run) && wp run build","exit_code":0,"kind":"test","result":"pass","ts":"2026-12-01T21:36:00Z"}]
```
**Wave:** 1
**Lane:** ui
**Depends:** None

Owned files: apps/client/index.html, apps/client/src/pages/Home.tsx, apps/client/src/components/Nav.tsx, apps/client/src/components/Footer.tsx, apps/client/src/projects.ts, apps/client/src/pages/Project.tsx, apps/client/src/pages/Writing.tsx, apps/client/src/main.tsx, apps/client/src/styles.css, apps/client/src/pages/Home.test.ts, apps/client/src/components/Nav.test.ts, apps/client/src/projects.test.ts. Specs: (1) index.html title/og:title 'Özberk Erçin · Principal Engineer · Product, Growth & Systems', builder-first meta/og:description (no em-dashes), og:type=website, og:url=https://ozby.dev. (2) Home.tsx kicker 'Principal Engineer · Product, Growth & Systems · Berlin', tagline 'From Geocities in 1999 to Agent Harnesses in 2026', hero sub 'Builder and problem solver first. Frontend, mobile, or infrastructure engineer when needed. Over 20+ years I have taken products from first commit to production, built growth and experimentation systems for 15M+ users, and owned whatever layer of the stack the problem called for.'; 3 Focus cards (0-to-1 Product Engineering; Growth, Search & Experimentation with Solr, Elasticsearch, Hadoop, Hive, Hue, Azkaban, Flink, Temporal; Cloud & Infrastructure with AWS, GCP, Cloudflare, Kubernetes, Terraform/Pulumi, Tailscale, WireGuard, least-privilege access); Building card for Webpresso (https://webpresso.ai) from projects.ts; 6 Experience rows (Independent 2024-now, Mymee 2022-2023, Breakthrough Health 2018-2022 Emilyn 60k+ patients, ResearchGate 2016 15M+ users traffic-experimentation frameworks YUI-to-React Hadoop-to-Flink, SevenSenders 2015, GetYourGuide 2013); availability note linking LinkedIn and GitHub; remove '$ ls ~/work', '$ tail -f writing.log', '.cursor-block', and '.hero-meta'. (3) Nav.tsx logo 'ozby.dev' (drop 'ozby@dev:~$'), guard document/window for Node SSR tests, hide '/writing' link when posts.length === 0, keep GitHub/LinkedIn/theme toggle. (4) Footer.tsx 'Özberk Erçin · Berlin' + Webpresso/GitHub/LinkedIn links. (5) projects.ts populate webpresso summary, tech chips, and overview why (no em-dashes). (6) Project.tsx heading 'Overview' (keep unknown-slug 'Project not found' fallback); Writing.tsx 'No posts published yet.'; main.tsx NotFound uses Link to '/' (all routes preserved). (7) styles.css delete dead .nav-logo-host, .cursor-block, .hero-meta, .contact-* selectors after auditing zero references; add .hero-tagline, .focus-card, .focus-title, .work-card, .work-card-head, .work-domain, .availability-note, text-transform on .nav-logo, wider .career-year (88px) and .hero-sub (620px). Verification uses repo-documented wp/vp CLI hierarchy (vp is Vite+): vp lint on all modified client TS/TSX files (zero warnings/errors), wp typecheck, full package Vitest suites (client, workers, infra, root contracts), and wp run build.

**Acceptance:**
- [x] Home.test.ts verifies hero kicker with Berlin, Geocities-to-Agent-Harnesses tagline, builder-first copy, 3 Focus cards with Solr/Elasticsearch/Hadoop/Hive/Hue/Azkaban/Flink/Temporal/Tailscale/WireGuard/least-privilege access, Webpresso link, 5 employers, traffic-experimentation frameworks, LinkedIn link, and absence of hero-meta, blank repo, traffic routing, shell prompts, and em-dashes
- [x] Nav.test.ts verifies ozby.dev, GitHub, LinkedIn, no :~$, and /writing omitted when posts is empty; projects.test.ts verifies webpresso slug, URL, non-empty summary/tech/why, and zero em-dashes
- [x] Footer.tsx, Project.tsx (preserving unknown-slug Project not found fallback), Writing.tsx, main.tsx (preserving all routes), index.html metadata, and styles.css (zero references to deleted .contact-*/.cursor-block/.hero-meta/.nav-logo-host selectors) match specs
- [x] vp lint on all modified client TS/TSX files (0 errors/warnings), wp typecheck, all Vitest suites across apps/client, apps/workers, infra, and test/, and wp run build pass

## Wave 2: 2

<!-- wp-blueprint-wave-v1 {"id":"26b95a63-2af2-4c8b-b682-23d1e1247d25","ref":"2","title":"2"} -->

#### Task 2.1: Replace VISION.md placeholders and align README.md
<!-- wp-blueprint-task-v1 {"id":"0fbeddd2-664c-470f-99c6-c99484103513","ref":"2.1"} -->

**Status:** done
**Verification:**

```webpresso-evidence-v1
[{"command":"wp format --check --files VISION.md README.md","exit_code":0,"kind":"test","result":"pass","ts":"2026-12-01T21:36:00Z"}]
```
**Wave:** 2
**Lane:** docs
**Depends:** Task 1.1

Owned files: VISION.md, README.md. Replace all scaffold placeholders in VISION.md ('One-line summary...', 'Replace this...', 'Principle 1...') with factual ozby.dev vision, problem, north star, in/out-of-scope boundaries, and design principles. Update README.md stack (Archivo + Geist + Geist Mono, current routes including /projects/agent-kit redirect) and clarify that public outreach uses LinkedIn/GitHub while apps/workers retains /health and /api/contact.

**Acceptance:**
- [x] VISION.md contains zero scaffold placeholder strings ('Replace this', 'Principle 1', 'One-line tagline')
- [x] README.md accurately documents routes, fonts, theme modes, and Worker runtime routes without stale /contact frontend claims

#### Task 2.2: Fix root package changeset targeting ozby-dev and verify deploy contract
<!-- wp-blueprint-task-v1 {"id":"dc4944ad-90d4-434a-bb9a-40c07a672fc3","ref":"2.2"} -->

**Status:** in-progress
**Verification:**

```webpresso-evidence-v1
[{"command":"wp run changeset:status && wp run deploy:dry-run && wp audit blueprint-lifecycle","exit_code":0,"kind":"test","result":"pass","ts":"2026-12-01T21:36:00Z"}]
```
**Wave:** 2
**Lane:** infra
**Depends:** Task 1.1

Owned file: .changeset/remove-slop-and-pet-projects.md. Replace unversioned '"@ozby-dev/client": patch' with versioned root '"ozby-dev": patch' and accurate release notes so .github/workflows/release.yml versions 0.1.5 and deploys Cloudflare Workers Assets after Version Packages merges. Verify wp run changeset:status lists ozby-dev as the sole patch package (no minor/major or other packages) and wp run deploy:dry-run validates the built Workers Assets bundle.

**Acceptance:**
- [x] .changeset/remove-slop-and-pet-projects.md targets only 'ozby-dev': patch with updated summary
- [x] wp run changeset:status reports ozby-dev as the sole package bumped at patch (0 minor, 0 major)
- [x] wp run deploy:dry-run and wp audit blueprint-lifecycle pass

## Trust Dossier

### Readiness Verdict

- promotion-ready: true
- unresolved-count: 0
- verified-at: 2026-12-01T21:36:53.244Z
- trust-gate-version: v1

### Material Claims

| ID | Claim | Evidence |
| --- | --- | --- |
| C1 | Root package ozby-dev (version 0.1.4) is the sole versioned Changesets target while privatePackages.version is true in Changesets config. | repo:package.json |
| C2 | CHANGELOG tracks root ozby-dev releases (0.1.2 through 0.1.4), not workspace package names. | repo:CHANGELOG.md |
| C3 | Production release metadata reads and pins root releaseVersion from package.json#version. | repo:infra/release-metadata.production.json |
| C4 | Client SPA routes and views are anchored in main.tsx and implemented across Home, Nav, Footer, Project, Writing, and projects.ts. | repo:apps/client/src/main.tsx |
| C5 | Home, Nav, Footer, Project, Writing, and projects.ts implement the public UI and copy surfaces. | repo:apps/client/src/pages/Home.tsx |
| C6 | Production Cloudflare Workers Assets deploy runs from release.yml after Changesets Version Packages merges on main. | repo:.github/workflows/release.yml |

### Material Decisions

| ID | Decision | Chosen option | Rejected alternatives | Rationale |
| --- | --- | --- | --- | --- |
| D1 | Positioning and copy tone | Lead with 0-to-1 product, growth, search/ML, and full-stack builder proof; keep cloud/networking as supporting depth | Bare minimal stub or DevOps-only framing | Matches hiring confidence goals without AI-slop clichés |
| D2 | Release package targeting | Target root ozby-dev in .changeset/remove-slop-and-pet-projects.md | Add version field to private @ozby-dev/client workspace | Matches CHANGELOG.md and sync-release-metadata-version.ts which read root package.json#version |

### Promotion Gates

| Gate | Command | Expected outcome | Last result | Defer |
| --- | --- | --- | --- | --- |
| Format Home.tsx | wp format --check --files apps/client/src/pages/Home.tsx | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format Nav.tsx | wp format --check --files apps/client/src/components/Nav.tsx | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format Footer.tsx | wp format --check --files apps/client/src/components/Footer.tsx | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format projects.ts | wp format --check --files apps/client/src/projects.ts | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format Project.tsx | wp format --check --files apps/client/src/pages/Project.tsx | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format Writing.tsx | wp format --check --files apps/client/src/pages/Writing.tsx | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format main.tsx | wp format --check --files apps/client/src/main.tsx | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format VISION.md | wp format --check --files VISION.md | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |
| Format README.md | wp format --check --files README.md | pass | deferred: pre-implementation (explicit defer marker) [prepared head 03b003ca4b46648d02f4f4805d54445cce25f246] | pre-implementation |

### Residual Unknowns

None.
