import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';

// Static metadata index (title + TL;DR + tags) — the searchable surface. Full
// article text is intentionally out of scope.
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const index = posts.map((post) => ({
    title: post.title,
    slug: post.slug,
    url: post.url,
    tldr: post.tldr,
    tags: post.tags,
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
};
