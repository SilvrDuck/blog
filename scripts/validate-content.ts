// Content gate. Runs before `astro build` (see the build script) and in CI.
// Self-contained on purpose: it reads the filesystem directly rather than going
// through astro:content, so it can run as a plain Node process.
//
// Hard errors (build fails); see spec §39. Soft warnings never fail the build.
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import yaml from 'js-yaml';

const POSTS_DIR = 'src/content/posts';
const TAGS_PATH = 'src/content/tags.yaml';

// Slugs (article directory names) may not take any of these.
const RESERVED = new Set([
  '',
  'index',
  'about',
  'archive',
  '404',
  'rss.xml',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'search-index.json',
  'og',
]);

// Strict in CI / production (Cloudflare Pages and GitHub Actions set CI=true).
const STRICT = process.env.CI === 'true';
const TITLE_MAX = 70;
const TLDR_MAX = 200;

const errors: string[] = [];
const warnings: string[] = [];

function frontmatter(file: string): Record<string, unknown> {
  const match = /^---\n([\s\S]*?)\n---/.exec(readFileSync(file, 'utf8'));
  if (!match) return {};
  return (yaml.load(match[1]) ?? {}) as Record<string, unknown>;
}

function gitHasDates(dir: string): boolean {
  try {
    const out = execFileSync('git', ['log', '--format=%cI', '--', dir], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out.length > 0;
  } catch {
    return false;
  }
}

const slugs: string[] = [];

for (const dirent of readdirSync(POSTS_DIR, { withFileTypes: true })) {
  if (!dirent.isDirectory()) continue;
  const slug = dirent.name;
  const dir = join(POSTS_DIR, slug);
  const hasMd = existsSync(join(dir, 'index.md'));
  const hasMdx = existsSync(join(dir, 'index.mdx'));

  if (hasMd && hasMdx)
    errors.push(`${slug}: has both index.md and index.mdx (only one is allowed).`);
  if (!hasMd && !hasMdx) {
    errors.push(`${slug}: has neither index.md nor index.mdx.`);
    continue;
  }
  if (slugs.includes(slug)) errors.push(`Duplicate slug "${slug}".`);
  slugs.push(slug);

  if (RESERVED.has(slug)) errors.push(`${slug}: slug collides with a reserved route.`);

  const entry = join(dir, hasMd ? 'index.md' : 'index.mdx');
  const data = frontmatter(entry);
  const title = typeof data.title === 'string' ? data.title.trim() : '';
  const tldr = typeof data.tldr === 'string' ? data.tldr.trim() : '';

  if (!title) errors.push(`${slug}: missing required "title".`);
  if (!tldr) errors.push(`${slug}: missing required "tldr".`);
  if (title.length > TITLE_MAX)
    warnings.push(
      `${slug}: title is ${title.length} chars (>${TITLE_MAX}); may truncate in social previews.`,
    );
  if (tldr.length > TLDR_MAX)
    warnings.push(
      `${slug}: tldr is ${tldr.length} chars (>${TLDR_MAX}); may truncate as a meta description.`,
    );

  const body = readFileSync(entry, 'utf8');
  for (const img of body.matchAll(/!\[(.*?)\]\(/g)) {
    if (img[1].trim() === '') warnings.push(`${slug}: an image is missing alt text.`);
  }

  if (STRICT && !gitHasDates(dir)) {
    errors.push(
      `${slug}: production build cannot compute Git dates (commit the article; CI needs fetch-depth: 0).`,
    );
  }
}

const tags = (
  existsSync(TAGS_PATH) ? (yaml.load(readFileSync(TAGS_PATH, 'utf8')) ?? {}) : {}
) as Record<string, unknown>;
const slugSet = new Set(slugs);

for (const slug of slugs) {
  const entry = tags[slug];
  if (!Array.isArray(entry) || entry.length === 0) {
    errors.push(`${slug}: must have at least one tag in ${TAGS_PATH}.`);
  }
}
for (const key of Object.keys(tags)) {
  if (!slugSet.has(key))
    errors.push(`${TAGS_PATH}: "${key}" does not match any article directory.`);
}

for (const warning of warnings) console.warn(`⚠  ${warning}`);

if (errors.length > 0) {
  for (const error of errors) console.error(`✗  ${error}`);
  console.error(`\nContent validation failed: ${errors.length} error(s).`);
  process.exit(1);
}

console.log(`✓  Content valid: ${slugs.length} article(s), ${warnings.length} warning(s).`);
