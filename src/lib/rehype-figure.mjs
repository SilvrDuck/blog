import { visit } from 'unist-util-visit';

// Plain-Markdown figure convention: a paragraph holding a single image becomes a
// <figure>, using the image title (`![alt](src "caption")`) as the <figcaption>.
// MDX posts can use the <Figure> component instead.
export function rehypeFigure() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || index === null || node.tagName !== 'p') return;
      const visible = node.children.filter((c) => !(c.type === 'text' && c.value.trim() === ''));
      if (visible.length !== 1) return;
      const img = visible[0];
      if (img.type !== 'element' || img.tagName !== 'img') return;

      const title = img.properties?.title;
      const figure = {
        type: 'element',
        tagName: 'figure',
        properties: { className: ['figure'] },
        children: [img],
      };
      if (typeof title === 'string' && title.length > 0) {
        delete img.properties.title;
        figure.children.push({
          type: 'element',
          tagName: 'figcaption',
          properties: {},
          children: [{ type: 'text', value: title }],
        });
      }
      parent.children[index] = figure;
    });
  };
}
