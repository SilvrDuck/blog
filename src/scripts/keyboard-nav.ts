// Left/right arrows move to the older/newer article. Guarded so it never fires
// while typing in a field, using a modifier, or when something already handled
// the key.
const nav = document.querySelector<HTMLElement>('[data-article-nav]');

if (nav) {
  const older = nav.dataset.older;
  const newer = nav.dataset.newer;

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;

    const target = event.target as HTMLElement | null;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) {
      return;
    }

    if (event.key === 'ArrowLeft' && older) window.location.href = older;
    else if (event.key === 'ArrowRight' && newer) window.location.href = newer;
  });
}
