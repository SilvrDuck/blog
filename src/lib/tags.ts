import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';

export const TAGS_PATH = 'src/content/tags.yaml';

let cache: Record<string, string[]> | null = null;

// Tags live outside frontmatter (in tags.yaml, keyed by slug) so retagging a
// post never registers as an edit to the article directory.
export function loadTags(): Record<string, string[]> {
  if (cache) return cache;
  const parsed = yaml.load(readFileSync(TAGS_PATH, 'utf8')) ?? {};
  cache = parsed as Record<string, string[]>;
  return cache;
}

export function tagsFor(slug: string): string[] {
  return loadTags()[slug] ?? [];
}

export function allTags(): string[] {
  const set = new Set<string>();
  for (const tags of Object.values(loadTags())) for (const tag of tags) set.add(tag);
  return [...set].sort();
}
