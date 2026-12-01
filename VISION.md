---
type: vision
last_updated: 2026-12-01
---

# ozby-dev Vision

Personal engineering site and writing surface for Özberk Erçin at `https://ozby.dev`.

## The problem

Hiring managers, technical founders, and peers evaluating senior 0-to-1 product, growth, and systems engineering work need clear, verifiable facts on production systems built and current technical focus without generic marketing or AI-generated filler.

## North star

> **Plain, accurate proof of principal-level product, growth, and systems engineering.**

The site states scope, systems operated, and links to active work directly, backed by a minimal static SPA deployed on Cloudflare Workers.

## Boundaries

**In scope**

- `apps/client`: React SPA for the home page, writing archive, and project overviews.
- `apps/workers`: Cloudflare Worker asset serving, `/health`, and backwards-compatible Worker runtime routes.
- `infra`: Preview and production deployment automation with Doppler/Webpresso secret isolation.
- `apps/client/src/content/posts/`: Markdown technical posts.

**Out of scope**

- Product documentation for Webpresso (lives on `webpresso.ai`).
- GitHub profile README (lives in `ozby/ozby`).
- Public contact form UI (outreach goes through LinkedIn and GitHub).

## Design principles

- Concrete systems over adjectives: state what was built, at what scale, and on which stack.
- Static-first edge delivery: prebuilt assets served via Cloudflare Workers Assets with minimal runtime surface.
- Repository-enforced hygiene: lint, typecheck, contract tests, and secret audits block regressions before deploy.
