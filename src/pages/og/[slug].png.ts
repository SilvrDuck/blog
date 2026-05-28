import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { getPosts } from '../../lib/posts';

// One fixed OG design from title + TL;DR + the struck-T identity. Satori renders
// text to vector paths, so the rasteriser needs no fonts and the output is
// byte-stable across machines.
const inter400 = readFileSync('src/assets/og/inter-400.ttf');
const inter700 = readFileSync('src/assets/og/inter-700.ttf');

const PAPER = '#faf8f4';
const INK = '#1f1c18';
const MUTED = '#655d51';
const GOLD = '#b07d2b';

interface Card {
  slug: string;
  title: string;
  tldr: string;
}

export async function getStaticPaths() {
  const posts = await getPosts();
  const cards: Card[] = posts.map((p) => ({ slug: p.slug, title: p.title, tldr: p.tldr }));
  cards.push({ slug: 'default', title: 'thvi.ch', tldr: 'Rare, polished technical writing.' });
  return cards.map((card) => ({ params: { slug: card.slug }, props: card }));
}

// Minimal hyperscript for satori's element tree (no JSX in a .ts endpoint).
function h(type: string, style: Record<string, unknown>, children: unknown): unknown {
  return { type, props: { style, children } };
}

export const GET: APIRoute = async ({ props }) => {
  const { title, tldr } = props as Card;
  const clipped = tldr.length > 165 ? `${tldr.slice(0, 162).trimEnd()}…` : tldr;

  const tree = h(
    'div',
    {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: '100%',
      height: '100%',
      padding: 72,
      backgroundColor: PAPER,
      color: INK,
      fontFamily: 'Inter',
    },
    [
      h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }, [
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontSize: 46, fontWeight: 700, lineHeight: 1 }, 'T'),
          h('div', { width: 46, height: 6, backgroundColor: GOLD, marginTop: 8 }, ''),
        ]),
        h(
          'div',
          { fontSize: 24, color: MUTED, letterSpacing: 4, textTransform: 'uppercase' },
          'thvi.ch',
        ),
      ]),
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { width: 64, height: 6, backgroundColor: GOLD, marginBottom: 28 }, ''),
        h('div', { fontSize: 62, fontWeight: 700, lineHeight: 1.08 }, title),
        h('div', { fontSize: 28, color: MUTED, lineHeight: 1.4, marginTop: 28 }, clipped),
      ]),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: inter400, weight: 400, style: 'normal' },
      { name: 'Inter', data: inter700, weight: 700, style: 'normal' },
    ],
  });

  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
