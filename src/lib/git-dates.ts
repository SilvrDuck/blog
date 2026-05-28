import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

export interface GitDates {
  originallyPostedOn: Date;
  editedOn: Date;
}

// Strict in CI / production builds (Cloudflare Pages and GitHub Actions both set
// CI=true). Locally, dates may be approximate so previews render without a full
// commit history.
const STRICT = process.env.CI === 'true';

const cache = new Map<string, GitDates>();

export function gitDatesForPost(slug: string): GitDates {
  const cached = cache.get(slug);
  if (cached) return cached;
  const dir = `src/content/posts/${slug}`;
  const dates = computeFromGit(dir) ?? approximate(dir);
  cache.set(slug, dates);
  return dates;
}

function computeFromGit(dir: string): GitDates | null {
  let out: string;
  try {
    out = execFileSync('git', ['log', '--format=%cI', '--', dir], {
      encoding: 'utf8',
      maxBuffer: 4 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
  if (!out) return null;
  const times = out
    .split('\n')
    .map((iso) => new Date(iso).getTime())
    .sort((a, b) => a - b);
  return { originallyPostedOn: new Date(times[0]), editedOn: new Date(times[times.length - 1]) };
}

function approximate(dir: string): GitDates {
  if (STRICT) {
    throw new Error(
      `No Git history for ${dir}. Production builds derive article dates from committer ` +
        `history — commit the article and ensure CI checks out full history (fetch-depth: 0).`,
    );
  }
  const mtime = safeMtime(dir);
  return { originallyPostedOn: mtime, editedOn: mtime };
}

function safeMtime(dir: string): Date {
  try {
    return statSync(dir).mtime;
  } catch {
    return new Date();
  }
}
