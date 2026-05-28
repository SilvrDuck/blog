import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// An article is a directory under src/content/posts/ whose name is the slug.
// The entry file is index.md or index.mdx; the slug drops the `/index.*` suffix
// so switching between .md and .mdx never changes the URL.
const posts = defineCollection({
  loader: glob({
    pattern: '**/index.{md,mdx}',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\/index\.mdx?$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    tldr: z.string().min(1),
  }),
});

export const collections = { posts };
