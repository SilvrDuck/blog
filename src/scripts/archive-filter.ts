// Archive tag filter. Without JS the page lists everything; with JS, clicking a
// tag (or arriving at /archive?tag=x) filters the list and reflects state in the
// URL via the History API — no reload.
const list = document.querySelector<HTMLElement>('[data-archive-list]');
const empty = document.querySelector<HTMLElement>('[data-archive-empty]');

if (list) {
  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-tags]'));

  const apply = (tag: string | null): void => {
    let shown = 0;
    for (const item of items) {
      const tags = (item.dataset.tags ?? '').split(' ');
      const match = !tag || tags.includes(tag);
      item.hidden = !match;
      if (match) shown += 1;
    }
    if (empty) empty.hidden = shown !== 0;
    document.querySelectorAll<HTMLElement>('[data-tag-link]').forEach((link) => {
      link.toggleAttribute('data-active', link.dataset.tagLink === tag);
    });
  };

  const tagFromUrl = (): string | null => new URLSearchParams(window.location.search).get('tag');

  apply(tagFromUrl());

  document.querySelectorAll<HTMLAnchorElement>('[data-tag-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const tag = link.dataset.tagLink ?? null;
      const url = tag ? `?tag=${encodeURIComponent(tag)}` : window.location.pathname;
      window.history.pushState({ tag }, '', url);
      apply(tag);
    });
  });

  window.addEventListener('popstate', () => apply(tagFromUrl()));
}
