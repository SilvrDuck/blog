import { visit } from 'unist-util-visit';

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Replace ```mermaid fences with a <figure> the client island hydrates. The
// <pre> holds the diagram source and is the fallback shown when JS is off.
export function remarkMermaid() {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (!parent || index === null || node.lang !== 'mermaid') return;
      parent.children[index] = {
        type: 'html',
        value:
          '<figure class="mermaid-diagram" data-mermaid>' +
          `<pre class="mermaid-src"><code>${escapeHtml(node.value)}</code></pre>` +
          '</figure>',
      };
    });
  };
}
