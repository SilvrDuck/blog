---
title: 'Dates From Git, Not From Frontmatter'
tldr: 'Hand-maintained post dates rot. This build log wires publication and edited dates straight from the article directory’s commit history, so the timeline is a fact instead of a chore.'
---

Every blog eventually accumulates a `date:` field that lies. You move a post,
you fix a typo two years later, you migrate platforms — and the number in the
frontmatter drifts away from what actually happened. So this site doesn't keep
one. The dates come from Git.

## The rule

Two dates, both derived from the commits that touched the article's directory:

- **Originally posted on** — the _earliest_ committer date.
- **Edited on** — the _latest_ committer date, shown only if it lands on a
  different calendar day.

Because tags live in a separate file, retagging a post never moves either date.
The article directory is the unit of identity, and its history is the timeline.

![The publishing flow: a branch becomes a preview, a merge becomes production.](./screenshot.png 'Drafting happens on branches; merging to main is the act of publishing.')

## The flow

```mermaid
flowchart LR
  A[Write locally] --> B[Push branch]
  B --> C[Preview deploy]
  C --> D[Merge to main]
  D --> E[Production]
```

There is no draft flag and no admin UI. Merging _is_ publishing, and the commit
that merges is the one that stamps the date.

## The computation

A directory can be touched by many commits; we want the extremes, so we read all
committer dates and take the min and max rather than trusting log order:

```ts
const times = gitLog(dir) // committer dates, ISO 8601
  .map((iso) => new Date(iso).getTime())
  .sort((a, b) => a - b);

const originallyPostedOn = new Date(times[0]);
const editedOn = new Date(times[times.length - 1]);
```

Locally, history may be shallow or absent, so dates are approximate and nothing
breaks. In CI the contract flips: the build **fails** if a post's dates can't be
computed, and the checkout fetches full history so they always can.

The payoff is small but durable — the kind of thing you set up once and never
think about again, which is exactly the bar a personal site should clear.
