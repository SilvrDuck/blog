# `thvi.ch` Blog Specification

## 1. Purpose

Build `thvi.ch` as a personal, single-author, static blog for thoughtful technical writing aimed at Hacker News-adjacent readers.

The site is primarily for publishing rare but polished essays and build logs about technology, software, architecture, machine learning, tools, and adjacent subjects. It is not a growth funnel, newsletter machine, portfolio site, CMS, or multi-author publication.

The main reader goal is simple: read a good post and leave satisfied. A secondary goal is quiet credibility: a reader should be able to understand who the author is and contact them if relevant.

## 2. Non-goals

The site must not become:

- A heavy web app.
- A CMS-backed site.
- A social network or comment platform.
- A personal-brand landing page.
- A newsletter-first growth funnel.
- A multi-author publishing system.
- A docs site.
- A portfolio site, beyond a minimal About page.
- A framework demo.

## 3. Core stack decision

Use **Astro** as the static site generator.

Reasons:

- Markdown-first.
- Static output.
- Good content collections.
- Supports colocated article assets.
- Supports MDX for posts that need embedded components.
- Allows rich interactive islands without turning the whole site into a client app.
- Works well with GitHub-hosted source and Cloudflare Pages deployment.

Use **Markdown by default** and **MDX only when needed**.

Use **pnpm** as the package manager.

Use **Node 24 LTS** pinned in the repo.

## 4. Deployment decision

Use **Cloudflare Pages**.

Production:

- Production branch: `main`.
- Canonical domain: `https://thvi.ch`.
- Production deploys only from `main`.
- Drafts are never deployed to the production site.

Previews:

- Every branch or PR gets a preview deployment.
- Preview URLs may be public but obscure.
- Preview deployments show the branch exactly as it would publish if merged.
- Drafting happens by branch or PR, not by hidden production content.

Domain:

- `thvi.ch` is the canonical site root.
- The existing site can be replaced entirely because there is no current content that needs migration.

## 5. Repository model

The repository is public.

The repository contains source only.

Do not commit generated build output such as `dist/`.

Required top-level files:

```txt
.node-version
package.json
pnpm-lock.yaml
astro.config.mjs
spec.md
LICENSE-CODE
LICENSE-CONTENT
README.md
```

Package management:

```txt
package manager: pnpm
lockfile: pnpm-lock.yaml
install command: pnpm install --frozen-lockfile
```

Node:

```txt
.node-version: 24
```

`package.json` should declare the pnpm version through the `packageManager` field.

## 6. Licensing

The repo is public and has separate licenses for content and code.

Content license:

- Creative Commons Attribution 4.0 International.
- File: `LICENSE-CONTENT`.
- Applies to articles, essays, and written content.

Code license:

- MIT.
- File: `LICENSE-CODE`.
- Applies to site source code, build scripts, components, and reusable implementation code.

Footer/license copy must make this split clear.

## 7. Author model

Single-author site.

No role system, author profiles, author permissions, or multi-author metadata.

The author is the only publisher.

## 8. Publishing model

Publishing rule:

```txt
merge to main = published
```

There is no `published: true` frontmatter gate.

There is no production draft system.

There is no CMS.

There is no admin UI.

The workflow is:

1. Write locally in Markdown or MDX.
2. Push a branch.
3. Review the Cloudflare Pages preview deployment.
4. Merge to `main` when ready.
5. Production deploys from `main`.

## 9. Article content model

Each article is a directory.

Canonical structure:

```txt
src/content/posts/
  why-types-rot/
    index.md
    diagram.png
    screenshot.webp
    data.json

  tiny-model-viewer/
    index.mdx
    demo-data.json
```

Rules:

- The article slug is the directory name.
- The entry file is either `index.md` or `index.mdx`.
- Normal articles use `index.md`.
- Articles with embedded components/widgets use `index.mdx`.
- Switching between `index.md` and `index.mdx` must not change the article URL.
- Colocated article assets live inside the article directory.
- Article-local resource changes count as edits.

The article directory is the unit of identity.

## 10. URLs and routing

Canonical site root:

```txt
https://thvi.ch
```

Article URLs are root-level slugs:

```txt
/why-types-rot
/some-build-log
/gps-like-explainer
```

No date in final article URLs.

Dates are used for sorting, metadata, display, RSS, and archives, but not for canonical article paths.

Reserved root-level paths:

```txt
/
/about
/archive
/rss.xml
/sitemap.xml
/search-index.json
```

Post slugs must not collide with reserved routes.

The build must fail if a post slug conflicts with a reserved route.

## 11. Homepage

The homepage is the latest chronological post, rendered in full.

Rules:

- `/` displays the most recent article by publication date.
- It uses the normal reading layout.
- It includes the left article sidebar.
- It is not a card list.
- It is not a marketing landing page.
- It is not an archive page.

The homepage is effectively “read the latest post immediately.”

## 12. Article pages

Individual article pages use root-level slugs.

Each article page includes:

- Site header.
- Left sidebar article list.
- Article title.
- Date metadata.
- Required TL;DR.
- Subtle clickable tags.
- Article body.
- Previous/next navigation by chronology.
- Keyboard left/right navigation.
- Footer/license information.

Article pages must work without client-side JavaScript for reading.

## 13. Archive page

Route:

```txt
/archive
```

Archive page content:

- All published articles.
- Sorted newest first.
- Each entry shows:
  - title
  - publication date
  - TL;DR
  - subtle tags

Archive filtering:

- Filtering is done with a small client-side enhancement.
- URL query params are used.
- Example:

```txt
/archive?tag=software
/archive?tag=architecture
```

Baseline behavior:

- Without JavaScript, `/archive` shows all articles.
- With JavaScript, tag filters update the visible list reactively.
- Filter state is reflected in the URL query params.

Tag links point to filtered archive URLs.

There are no separate generated tag pages.

## 14. About page

Route:

```txt
/about
```

Purpose:

- Minimal credibility layer.
- Explain who the author is.
- Provide contact routes.
- Mention the writing principles and AI disclosure.
- Link to GitHub and LinkedIn.

The About page must not become a full portfolio.

Contact links:

- Email.
- GitHub.
- LinkedIn.

No contact form.

## 15. Sidebar

The site has a left sidebar on reading pages.

Reading pages:

- Homepage.
- Individual article pages.

The sidebar does not need to appear on About or Archive unless the final layout naturally supports it, but the intended behavior is reading pages only.

Sidebar contents:

1. Search input.
2. Chronological article list, newest first.

Article list:

- Title only by default.
- Current article is highlighted clearly.
- Desktop hover can show the article TL;DR.
- Search filters the article list.

Mobile behavior:

- No cramped fixed sidebar.
- Provide a proper mobile UX using a drawer, collapsible menu, or top “Articles” control.
- Do not rely on hover for mobile.
- On mobile, TL;DR appears at the start of the article and on the archive page only.

## 16. Search

Search appears at the top of the sidebar.

Scope:

- Article titles.
- Article TL;DRs.
- Tags.

Search does not search full article text.

Search results are shown by filtering the sidebar article list.

Implementation:

- Generate a small static JSON metadata index at build time.
- Do not use Pagefind at launch.
- Do not use Algolia.
- Do not use a server search service.

Example generated index:

```json
[
  {
    "title": "Why Types Rot",
    "slug": "why-types-rot",
    "url": "/why-types-rot",
    "tldr": "Type systems help most when they model pressure points, not organizational wishes.",
    "tags": ["software", "architecture"]
  }
]
```

## 17. Tags

Tags are loose and evolving.

Tags are not stored in article frontmatter.

Tags live in a separate YAML index.

Reason:

- Tags may be added, removed, or reorganized over time.
- Updating tags must not make the article appear edited.

Required file:

```txt
src/content/tags.yaml
```

Shape:

```yaml
why-types-rot:
  - software
  - architecture
  - types

some-build-log:
  - tools
  - build-log
```

Rules:

- Key is the article slug.
- Slug comes from the article directory name.
- Every published article must be present in `tags.yaml`.
- Every published article must have at least one tag.
- `tags.yaml` must not reference a non-existent article slug.
- The build must fail if these rules are violated.

Display:

- Tags are visible but subtle on article pages.
- Tags are clickable.
- Tag links point to `/archive?tag=<tag>`.
- Archive filtering uses URL params and client-side filtering.

## 18. Article frontmatter

Article frontmatter must be light.

Required fields:

```yaml
---
title: 'Why Types Rot'
tldr: 'Type systems help most when they model pressure points, not organizational wishes.'
---
```

Required:

- `title`
- `tldr`

Not required:

- `date`
- `updated`
- `tags`
- `author`
- `published`

Forbidden or discouraged:

- Manual `date` for normal publishing.
- Manual `updated` for normal publishing.
- Tags in frontmatter.
- Draft flags as the production publishing model.

`title` and `tldr` are used for:

- Article page.
- Archive.
- Sidebar search.
- Hover TL;DR.
- RSS.
- Open Graph image generation.
- SEO metadata.

## 19. Date model

Do not babysit dates manually.

Visible article dates:

- “Originally posted on …”
- “Edited on …” only when different from original date.

Visible date format:

```txt
28 May 2026
```

No time of day in visible UI.

Date source:

- Use local Git history in CI/build.
- Do not use GitHub API.
- Do not depend on PR metadata.
- Do not require a specific merge strategy.

Publication date:

```txt
earliest committer date in main history touching the article directory
```

Edited date:

```txt
latest committer date in main history touching the article directory
```

If the two dates are the same calendar date, hide the edited date.

Any change inside the article directory counts as an edit, including:

- `index.md`
- `index.mdx`
- screenshots
- diagrams
- data files
- colocated components
- other article-local resources

Tag changes do not count as article edits because tags live in the separate root-level tag index.

Local development:

- Dates may be approximate.
- Avoid complex local date reconstruction.
- Local preview only needs articles to render in context.

Production:

- Production build must fail if article dates cannot be computed.
- CI must check out enough Git history to compute dates.
- Do not use shallow Git checkout for production builds.

## 20. Previous/next navigation

Previous and next are chronological.

Rules:

- `← Older` points to the previous article by publication date.
- `Newer →` points to the next article by publication date.
- Article pages include visible previous/next links.
- Keyboard left/right arrows navigate previous/next.
- Keyboard navigation must not interfere with normal text input, search input, or accessibility expectations.

## 21. Reading layout and visual design

Design direction:

- Custom simple design from scratch.
- Distinct but restrained.
- Typography-first.
- Engineered and intentional.
- No heavy theme.
- No component library.
- No flashy landing page.

The writing carries the experience; the site should not impose a strong editorial voice beyond good typography and layout.

The site should feel suitable for rare, durable technical essays.

## 22. Light/dark mode

Required.

Behavior:

- Default follows system preference.
- User can manually override light/dark mode.
- Theme choices:
  - system
  - light
  - dark

Implementation requirements:

- Avoid flash of incorrect theme on load.
- Use theme tokens.
- Do not hardcode colors throughout components.
- Mermaid diagrams must use the same theme tokens or compatible themed values.
- Manual preference persists locally.

## 23. Accessibility

Accessibility must be good by default.

Requirements:

- Semantic HTML.
- Proper heading structure.
- Keyboard navigation.
- Visible focus states.
- Sufficient color contrast in light and dark themes.
- Reading must not depend on JavaScript.
- Sidebar/mobile navigation must be keyboard accessible.
- Search input must be labeled.
- Images must support alt text.
- Figures must support captions.
- Interactive components must be accessible case by case.

Automated accessibility checks should be part of strict validation.

## 24. SEO and metadata

SEO goal:

- Reasonable discoverability.
- Best-practice hygiene.
- No aggressive content optimization.

Required:

- Per-page title.
- Per-page meta description from `tldr` where relevant.
- Canonical URLs.
- Sitemap.
- RSS feed.
- Open Graph metadata.
- Social preview images.
- Semantic HTML.
- Clean stable URLs.

Do not optimize writing style or content for SEO.

## 25. RSS

RSS is required.

Rules:

- RSS must include published articles.
- RSS ordering follows publication date, newest first.
- RSS should use article title, canonical URL, publication date, and TL;DR.
- RSS link must be discoverable in the HTML head.
- RSS link should also be visible somewhere reasonable in site chrome or footer.

## 26. Analytics

Use privacy-friendly analytics.

Preferred implementation:

- Cloudflare Web Analytics or Cloudflare-native visibility.

Analytics should answer:

- Is anyone reading this?
- Where did readers come from?
- Which essays are popular?
- Did a post spike?

Do not implement invasive tracking.

Do not build funnels.

Do not add full event analytics unless a future need appears.

## 27. Comments and discussion

No comments on the site.

No native comments.

No Giscus.

No GitHub Issues comment integration.

No third-party comment platform.

If a post is discussed somewhere else, a manual inline link may be added later, such as “discussed on Hacker News.”

## 28. Links and citations

Use normal inline Markdown links.

No special citation system.

No footnote requirement.

External links should look normal.

Do not add external-link icons.

## 29. Headings and anchors

Headings get automatic anchors.

Rules:

- Heading IDs are generated from heading text.
- Generated IDs must be deterministic.
- Duplicate headings must be handled safely.
- Heading anchors are useful for sharing sections.
- Anchor UI should be accessible and not visually loud.

Long-term stability:

- Article URLs are stable.
- Heading anchors are not part of the permanence contract.
- If heading text changes, the anchor may change.
- No manual anchor alias system at launch.

No automatic table of contents.

If an article needs a table of contents, write it manually in the article.

## 30. Code blocks

Code block requirements:

- Basic readable code blocks.
- Syntax highlighting.
- Copy button is acceptable.
- No notebook-like execution at launch.
- No heavy code presentation framework.
- Filenames and highlighted lines are not required for launch.

## 31. Images and media

Media support matters.

Expected usage:

- Mostly text.
- Build logs may have screenshots and diagrams.
- Some posts may have optional share/social visuals.
- No forced hero image per post.

Requirements:

- Colocated article images.
- Automatic image optimization where reasonable.
- Support for figures and captions.
- Good responsive image behavior.
- Good alt text behavior.

## 32. Diagrams

Support both:

- Mermaid diagrams in Markdown/MDX.
- Handmade/exported images.

Mermaid requirements:

- Mermaid must work well.
- Mermaid must not use ugly defaults.
- Mermaid must be themed to match the site.
- Mermaid must work in light and dark mode.
- Mermaid labels should be kept simple.

Do not require interactive diagrams at launch beyond what rich MDX posts can later provide.

## 33. Interactive articles

Interactive support must be open-ended.

Normal articles:

- Use Markdown.
- Mostly text and images.

Rich articles:

- Use MDX.
- Can embed custom components inside the article.
- Can use colocated data/assets.
- Can include full custom visual or interactive sections.

Very rich articles should still live inside the normal blog layout.

They must keep:

- Header.
- Article metadata.
- RSS inclusion.
- Previous/next navigation.
- Accessibility baseline.
- Canonical URL structure.

They may use custom wide or full-width sections when needed.

Target capability:

- The system should be capable of supporting Ciechanowski-style long-form interactive explainers over time.

Component technology:

- Decide case by case.
- Do not add a global UI framework just because one article might need interactivity.
- Plain posts should stay zero or near-zero JavaScript.
- Rich posts may add dependencies when justified.

Dependencies:

- Fewer dependencies are preferred overall.
- Interactive dependencies are allowed when justified.
- Dependency impact should be visible in review: bundle size, scope, and whether it affects only that post or the whole site.

External scripts/CDNs:

- Allowed if justified.
- Prefer self-contained/local/bundled implementations.
- Important essays should not casually depend on fragile third-party embeds.
- If an external embed is central, consider a local fallback or screenshot.

## 34. Open Graph images

Open Graph images are auto-generated for articles.

Inputs:

- Article title.
- Article `tldr`.
- Site identity.

Design:

- One fixed design.
- No light/dark variants.
- Consistent and reliable.

No manual OG image is required for launch.

Optional custom OG image support can be added later if genuinely needed.

## 35. Logo and favicon

Use a small monogram/icon identity.

The final monogram direction is decided during design.

Requirements:

- Restrained.
- Works as favicon.
- Works in OG image design.
- Does not dominate the writing.
- Can be name-based, domain-based, or abstract depending on final design.

## 36. AI disclosure

The site must include a clear but restrained disclosure.

Meaning:

- Articles are human-written.
- AI is not used to write the prose.
- AI may be used to catch factual errors, inconsistencies, and similar review issues.

Placement:

- About page.
- Footer or site note if it fits naturally.

Tone:

- Small and factual.
- Not a loud badge.

Example copy:

```txt
Writing is mine. AI may be used as a review tool for factual checks, inconsistencies, and errors, not to write the articles.
```

## 37. LLM proofreading skill

The repository should include a Claude Code skill using the proper `SKILL.md` convention.

Purpose:

- Opt-in proofreading/review workflow.
- Capture author-specific points of attention later.
- Help check factual errors, inconsistencies, and review concerns.

Important:

- The LLM proofreading skill is not part of automated publish gates.
- It must not rewrite articles by default.
- It must respect the policy that the writing remains human-written.
- It should be invoked manually when desired.

Expected structure:

```txt
.skills/
  proofreading/
    SKILL.md
```

The exact skill contents can be defined later.

## 38. Quality gates and validation

Validation should be strict and programmatic.

No spelling or prose style linting in CI.

The author handles proofreading manually.

CI/build checks should include:

- Install with frozen lockfile.
- Build.
- Typecheck.
- Lint.
- Formatting check if applicable.
- Accessibility checks.
- Broken internal link checks.
- HTML validity or equivalent structural checks.
- RSS generation check.
- Sitemap generation check.
- Metadata validation.
- Tag index validation.
- Required `tldr` validation.
- Reserved route collision validation.
- Production Git date computation validation.
- Optional Lighthouse budget later.

Production deploys are strict:

- Failing checks block production deploy.
- Broken build blocks deploy.
- Missing required metadata blocks deploy.
- Missing dates block deploy.
- Invalid tag index blocks deploy.

Previews may surface issues, but production must not deploy if strict checks fail.

## 39. Build-time validations

The build must fail if:

- A published article has no `title`.
- A published article has no `tldr`.
- A published article slug is missing from `tags.yaml`.
- A `tags.yaml` entry references a non-existent slug.
- A published article has zero tags.
- Two posts resolve to the same slug.
- A post slug collides with a reserved route.
- Both `index.md` and `index.mdx` exist in the same article directory.
- Neither `index.md` nor `index.mdx` exists in an article directory.
- Production article dates cannot be computed from Git history.
- RSS cannot be generated.
- Sitemap cannot be generated.

The build should warn or fail, depending on severity, if:

- Images are missing alt text.
- Internal links are broken.
- Headings produce duplicate anchors in a way that cannot be resolved.
- Metadata is too long for reasonable social previews.

## 40. Git-derived date implementation requirements

Use local Git history.

No GitHub API.

No committed generated metadata.

No manual date frontmatter.

Implementation sketch:

For each article directory:

```txt
src/content/posts/<slug>/
```

Compute:

```txt
originallyPostedOn = earliest committer date of commits touching that directory
editedOn = latest committer date of commits touching that directory
```

Use committer date, not author date.

CI must fetch enough history:

```txt
fetch-depth: 0
```

Local development may use simpler approximations.

Production must fail if real dates cannot be computed.

## 41. Sample posts

Include two simple sample posts for visual testing.

Do not build a special exclusion system.

They are normal content files.

The author will avoid merging them to production when real content is ready.

Suggested samples:

```txt
src/content/posts/sample-plain-essay/index.md
src/content/posts/sample-build-log/index.md
```

Purpose:

- Validate article typography.
- Validate sidebar.
- Validate archive.
- Validate code blocks.
- Validate images/figures.
- Validate Mermaid.
- Validate TL;DR display.
- Validate tags.

## 42. Navigation model

Top-level navigation should be minimal.

Likely links:

- Home.
- Archive.
- About.
- RSS.

Do not add unnecessary sections.

Article navigation:

- Left sidebar article list.
- Previous/next chronological links.
- Keyboard left/right support.
- Archive page for browsing with TL;DRs.

No automatic related-post system beyond tags/archive filtering.

## 43. Homepage/sidebar relationship

The homepage renders the latest post in the same reading environment as article pages.

The left sidebar provides the full chronological article list and search.

The current article is highlighted in the sidebar whether the reader is on `/` or on the article’s canonical slug.

The latest article should have one canonical article URL, but `/` renders it as the homepage.

The canonical URL metadata for the homepage should remain `/`.

The canonical URL metadata for the individual article should be `/<slug>`.

Avoid duplicate-content issues as much as is practical, but the UX decision is that `/` displays the latest post.

## 44. Markdown and MDX behavior

Markdown must be pleasant for normal writing.

Requirements:

- Standard Markdown syntax.
- Frontmatter.
- Code fences.
- Inline links.
- Images.
- Figures/captions through a simple convention or component.
- Mermaid fences or a simple Mermaid component.
- Automatic heading anchors.

MDX is reserved for special cases:

- Embedded widgets.
- Custom components.
- Rich interactive sections.
- Per-article imports.

The same article slug and URL must survive switching from Markdown to MDX.

## 45. Performance principles

Default pages should be fast.

Principles:

- Static HTML first.
- Minimal JavaScript by default.
- No global UI framework unless genuinely needed.
- Sidebar search can use small client-side JS.
- Archive filtering can use small client-side JS.
- Interactive posts may ship more JS when justified.
- Avoid heavy dependencies on normal pages.
- Optimize images.
- Avoid analytics bloat.

## 46. Privacy principles

The site should be privacy-conscious.

Rules:

- No invasive analytics.
- No ad tech.
- No tracking pixels beyond selected privacy-friendly analytics.
- No comments system requiring third-party identity.
- External embeds/scripts are allowed when justified, but should be considered carefully.

## 47. Error pages

Provide simple static error pages.

Required:

- `404` page.

The 404 page should be minimal and useful:

- Say the page was not found.
- Link to home.
- Link to archive.

## 48. File naming conventions

Article directories:

- kebab-case.
- Stable once published.
- Used as slug.

Examples:

```txt
why-types-rot
small-models-large-systems
building-a-local-toolbox
```

Article entry:

```txt
index.md
```

or:

```txt
index.mdx
```

Only one entry file is allowed per article directory.

## 49. Suggested source tree

```txt
.
├── .node-version
├── package.json
├── pnpm-lock.yaml
├── astro.config.mjs
├── spec.md
├── README.md
├── LICENSE-CODE
├── LICENSE-CONTENT
├── src
│   ├── content
│   │   ├── posts
│   │   │   ├── sample-plain-essay
│   │   │   │   └── index.md
│   │   │   └── sample-build-log
│   │   │       ├── index.md
│   │   │       └── screenshot.webp
│   │   └── tags.yaml
│   ├── pages
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── archive.astro
│   │   ├── rss.xml.ts
│   │   └── [...slug].astro
│   ├── layouts
│   │   ├── BaseLayout.astro
│   │   └── ArticleLayout.astro
│   ├── components
│   │   ├── Sidebar.astro
│   │   ├── ThemeToggle.astro
│   │   ├── ArticleMeta.astro
│   │   ├── ArticleNav.astro
│   │   ├── Mermaid.astro
│   │   └── Figure.astro
│   ├── scripts
│   │   ├── sidebar-search.ts
│   │   ├── archive-filter.ts
│   │   └── theme.ts
│   ├── styles
│   │   ├── global.css
│   │   └── tokens.css
│   └── lib
│       ├── posts.ts
│       ├── tags.ts
│       ├── git-dates.ts
│       ├── validate-content.ts
│       └── og.ts
├── scripts
│   ├── validate-content.ts
│   ├── check-links.ts
│   └── generate-og.ts
└── .skills
    └── proofreading
        └── SKILL.md
```

This tree is a guideline, not a hard requirement. Keep it simple if Astro conventions suggest a cleaner implementation.

## 50. Final decision summary

- Site generator: Astro.
- Package manager: pnpm.
- Node: 24 LTS.
- Deployment: Cloudflare Pages.
- Domain: `thvi.ch` root.
- Repo: public, source-only.
- Content license: CC BY 4.0.
- Code license: MIT.
- Main content: Markdown.
- Rich content: MDX.
- Article unit: one directory per post.
- Entry file: `index.md` or `index.mdx`.
- Slug: article directory name.
- Article URLs: root-level slug, no date.
- Homepage: latest chronological article in full.
- Sidebar: left sidebar on reading pages.
- Sidebar search: title + TL;DR + tags.
- Archive: all articles with TL;DRs.
- Tags: separate YAML index.
- Tag filtering: `/archive?tag=...` with small client-side enhancement.
- Dates: Git-derived committer dates from article directory history.
- Visible dates: calendar date only.
- Drafting: branch/PR preview deployments.
- Publishing: merge to `main`.
- Comments: none.
- RSS: required.
- Analytics: privacy-friendly Cloudflare-oriented analytics.
- Theme: light/dark/system with manual override.
- Accessibility: required and validated.
- SEO: best-practice hygiene, not optimization-driven.
- OG images: auto-generated from title + TL;DR.
- Diagrams: Mermaid plus handmade images.
- Interactive posts: open-ended MDX escape hatch.
- Dependenc
