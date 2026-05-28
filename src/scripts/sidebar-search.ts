// Sidebar enhancements: filter the article list by title/TL;DR/tags, and drive
// the mobile drawer. Without JS the full list shows and the drawer is irrelevant
// (the sidebar is static on small screens too).
const input = document.querySelector<HTMLInputElement>('[data-search-input]');
const list = document.querySelector<HTMLElement>('[data-article-list]');
const noResults = document.querySelector<HTMLElement>('[data-no-results]');

if (input && list) {
  const items = Array.from(list.querySelectorAll<HTMLElement>('.article-item'));
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let shown = 0;
    for (const item of items) {
      const match = query === '' || (item.dataset.haystack ?? '').includes(query);
      item.hidden = !match;
      if (match) shown += 1;
    }
    if (noResults) noResults.hidden = shown !== 0;
  });
}

const toggle = document.querySelector<HTMLButtonElement>('[data-sidebar-toggle]');
const panel = document.getElementById('sidebar-panel');
const backdrop = document.querySelector<HTMLElement>('[data-sidebar-backdrop]');

function setDrawer(open: boolean): void {
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  panel.classList.toggle('open', open);
  if (backdrop) backdrop.hidden = !open;
  document.body.classList.toggle('drawer-open', open);
}

if (toggle && panel) {
  toggle.addEventListener('click', () => {
    setDrawer(toggle.getAttribute('aria-expanded') !== 'true');
  });
  backdrop?.addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setDrawer(false);
  });
}
