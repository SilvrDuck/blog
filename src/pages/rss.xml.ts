import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'thvi.ch',
    description: 'Rare, polished technical writing.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.title,
      description: post.tldr,
      link: post.url,
      pubDate: post.originallyPostedOn,
    })),
  });
}
