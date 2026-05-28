import { getCollection, type CollectionEntry } from 'astro:content';
import { gitDatesForPost } from './git-dates';
import { tagsFor } from './tags';

export interface Post {
  slug: string;
  url: string;
  title: string;
  tldr: string;
  tags: string[];
  originallyPostedOn: Date;
  editedOn: Date;
  showEdited: boolean;
  entry: CollectionEntry<'posts'>;
}

let cache: Post[] | null = null;

// Single source of truth: every page reads posts through here, already enriched
// with Git dates and tags and sorted newest-first by publication date.
export async function getPosts(): Promise<Post[]> {
  if (cache) return cache;
  const posts = (await getCollection('posts')).map(toPost);
  posts.sort((a, b) => b.originallyPostedOn.getTime() - a.originallyPostedOn.getTime());
  cache = posts;
  return posts;
}

export async function getLatestPost(): Promise<Post> {
  const posts = await getPosts();
  if (posts.length === 0)
    throw new Error('No posts found; the homepage needs at least one article.');
  return posts[0];
}

// Newest-first ordering means the newer neighbour sits at i-1 and the older at i+1.
export async function getAdjacent(
  slug: string,
): Promise<{ older: Post | null; newer: Post | null }> {
  const posts = await getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return {
    newer: i > 0 ? posts[i - 1] : null,
    older: i >= 0 && i < posts.length - 1 ? posts[i + 1] : null,
  };
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function toPost(entry: CollectionEntry<'posts'>): Post {
  const slug = entry.id;
  const { originallyPostedOn, editedOn } = gitDatesForPost(slug);
  return {
    slug,
    url: `/${slug}`,
    title: entry.data.title,
    tldr: entry.data.tldr,
    tags: tagsFor(slug),
    originallyPostedOn,
    editedOn,
    showEdited: !sameCalendarDay(originallyPostedOn, editedOn),
    entry,
  };
}

function sameCalendarDay(a: Date, b: Date): boolean {
  return a.toISOString().slice(0, 10) === b.toISOString().slice(0, 10);
}
