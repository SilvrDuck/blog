# thvi.ch

Source for [thvi.ch](https://thvi.ch) — a personal, single-author static blog for rare,
polished technical writing. Built with [Astro](https://astro.build), deployed to Cloudflare
Pages. This repository is public and contains source only (no build output).

## Stack

- **Astro** (static output) — Markdown by default, MDX where a post needs components.
- **pnpm** — `pnpm install --frozen-lockfile`.
- **Node 24** — pinned in `.node-version`.

## Develop

```sh
pnpm install
pnpm dev          # local dev server
pnpm build        # validate content, then build to dist/
pnpm preview      # preview the built site
```

Quality gates (also run in CI):

```sh
pnpm check        # astro check (typecheck)
pnpm lint         # eslint
pnpm format:check # prettier
pnpm validate     # content rules (tags, slugs, reserved routes, dates)
pnpm test:links   # broken internal links (needs a build first)
pnpm test:a11y    # accessibility (needs a running preview; uses system Chromium)
```

## Writing

An article is a **directory** under `src/content/posts/`. The directory name is the slug
and the URL (`src/content/posts/why-types-rot/` → `/why-types-rot`). The entry file is
`index.md` (normal) or `index.mdx` (needs components) — never both. Colocated images and
data live in the same directory.

Frontmatter is intentionally light — only `title` and `tldr` are required. Dates are
**not** written by hand: publication and edited dates are derived from Git committer
history of the article directory at build time. Tags are **not** in frontmatter; they live
in `src/content/tags.yaml`, keyed by slug, so retagging a post never counts as an edit.

## Publishing

`merge to main = published`. There is no draft flag, no CMS, no admin UI.

1. Write locally on a branch.
2. Push — Cloudflare Pages builds a preview deployment.
3. Merge to `main` — production deploys from `main`.

## Licensing

Two licenses, by file type:

- **Content** (articles, essays, prose) — [CC BY 4.0](./LICENSE-CONTENT).
- **Code** (site source, components, scripts) — [MIT](./LICENSE-CODE).

## Proofreading

`.skills/proofreading/SKILL.md` is an opt-in Claude Code skill for factual/consistency
review. It is **not** part of the publish gates and never rewrites prose — the writing
stays human-written.
