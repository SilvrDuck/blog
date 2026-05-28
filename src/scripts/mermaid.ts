// Mermaid as a lazy island: if a post has no diagram, the library is never
// imported. Diagrams are themed from the site's CSS tokens and re-rendered when
// the theme changes. The <pre> source stays as the no-JS fallback.
const blocks = Array.from(document.querySelectorAll<HTMLElement>('.mermaid-diagram[data-mermaid]'));

if (blocks.length > 0) {
  void renderAll(blocks);
}

async function renderAll(blocks: HTMLElement[]): Promise<void> {
  const { default: mermaid } = await import('mermaid');
  const sources = blocks.map((b) => b.querySelector('.mermaid-src')?.textContent ?? '');
  let pass = 0;

  const draw = async (): Promise<void> => {
    pass += 1;
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: getComputedStyle(document.body).fontFamily,
      themeVariables: themeVariables(),
    });

    await Promise.all(
      blocks.map(async (block, i) => {
        const source = sources[i];
        if (!source.trim()) return;
        try {
          const { svg } = await mermaid.render(`mermaid-${i}-${pass}`, source);
          let target = block.querySelector<HTMLElement>('.mermaid-rendered');
          if (!target) {
            target = document.createElement('div');
            target.className = 'mermaid-rendered';
            block.prepend(target);
          }
          target.innerHTML = svg;
          block.dataset.rendered = '';
        } catch {
          // Leave the <pre> fallback in place if a diagram fails to parse.
        }
      }),
    );
  };

  await draw();

  const observer = new MutationObserver((mutations) => {
    if (mutations.some((m) => m.attributeName === 'data-theme')) void draw();
  });
  observer.observe(document.documentElement, { attributes: true });
}

function themeVariables(): Record<string, string> {
  const cs = getComputedStyle(document.documentElement);
  const token = (name: string) => cs.getPropertyValue(name).trim();
  const ink = token('--ink');
  const paper = token('--paper-raised');
  const rule = token('--rule-strong');
  const accent = token('--accent-line');
  const muted = token('--ink-muted');
  return {
    background: paper,
    mainBkg: paper,
    primaryColor: paper,
    primaryBorderColor: rule,
    primaryTextColor: ink,
    secondaryColor: paper,
    tertiaryColor: paper,
    nodeBorder: rule,
    clusterBkg: 'transparent',
    clusterBorder: rule,
    lineColor: accent,
    textColor: ink,
    edgeLabelBackground: paper,
    labelTextColor: muted,
  };
}
