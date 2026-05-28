// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { remarkMermaid } from './src/lib/remark-mermaid.mjs';
import { rehypeFigure } from './src/lib/rehype-figure.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://thvi.ch',
  markdown: {
    shikiConfig: {
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
    },
    processor: unified({
      remarkPlugins: [remarkMermaid],
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'append',
            properties: { className: ['heading-anchor'], ariaLabel: 'Link to this section' },
            content: { type: 'text', value: '#' },
          },
        ],
        rehypeFigure,
      ],
    }),
  },
  integrations: [mdx(), sitemap()],
});
