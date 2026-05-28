---
name: proofreading
description: >-
  Opt-in review of a draft article on thvi.ch — checks facts, internal
  consistency, and clarity, and reports issues for the author to act on. Use only
  when the author explicitly asks to proofread or review a post. Never rewrites
  prose; the writing stays human-written.
disable-model-invocation: true
---

# Proofreading thvi.ch articles

A manual, opt-in review pass. It surfaces problems; the author fixes them. This
skill is **not** part of the publish gates and must never edit an article's prose
on its own.

## When to use

Only when the author explicitly asks — e.g. "proofread `why-types-rot`" or
"review this draft." Do not invoke it automatically, and do not run it as part of
a build, commit, or CI step.

## Hard rules

- **Do not rewrite the article.** Report findings; let the author decide. The
  site's policy is that prose is human-written (see the About page and footer).
- **Do not change voice, structure, or argument.** You are checking, not editing.
- If asked to apply a fix, make the smallest change that resolves the specific
  issue, show it as a diff, and stop. Never bulk-rewrite.

## What to check

Read the article at `src/content/posts/<slug>/index.{md,mdx}` and report, grouped
by severity:

1. **Factual claims** — anything checkable (numbers, dates, names, versions,
   quotes, technical assertions). Flag claims that are wrong, unverifiable, or
   need a source. Do not invent sources.
2. **Internal consistency** — contradictions within the piece; a TL;DR that
   doesn't match the body; terms or names used inconsistently; broken numbering
   or references ("as shown above" with nothing above).
3. **Clarity** — sentences that are genuinely ambiguous or hard to parse. Be
   sparing: this is the author's voice, not yours.
4. **Mechanics** — obvious typos, broken Markdown, malformed links, code fences
   that won't render, a missing image alt, a Mermaid block with a syntax error.

Do **not** check spelling/style pedantically or impose a house style — CI does no
prose linting, and the author handles polish.

## Output

A short report:

- **Must fix** — factual errors, contradictions, broken markup.
- **Consider** — clarity or consistency suggestions, each with the location
  (line or quoted phrase) and a one-line reason.
- **Looks good** — note if a section is clean, so the author knows it was read.

End by asking whether the author wants help applying any specific fix.

## Author notes

Capture recurring points of attention here over time (claims to always
double-check, terms to keep consistent, etc.). Empty for now.
