// Client logic for the theme toggle. The no-flash <head> snippet has already
// resolved and applied `data-theme`; this only wires the cycling button and
// keeps `system` in sync with the OS preference.
type ThemeChoice = 'system' | 'light' | 'dark';

const KEY = 'theme';
const ORDER: ThemeChoice[] = ['system', 'light', 'dark'];
const media = window.matchMedia('(prefers-color-scheme: dark)');

function getChoice(): ThemeChoice {
  const stored = localStorage.getItem(KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'system';
}

function resolve(choice: ThemeChoice): 'light' | 'dark' {
  if (choice === 'system') return media.matches ? 'dark' : 'light';
  return choice;
}

function apply(choice: ThemeChoice): void {
  document.documentElement.dataset.theme = resolve(choice);
}

const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

function reflect(): void {
  if (!button) return;
  const choice = getChoice();
  button.dataset.choice = choice;
  button.setAttribute('aria-label', `Theme: ${choice}. Activate to cycle.`);
}

if (button) {
  reflect();
  button.addEventListener('click', () => {
    const next = ORDER[(ORDER.indexOf(getChoice()) + 1) % ORDER.length];
    if (next === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
    apply(next);
    reflect();
  });
  media.addEventListener('change', () => {
    if (getChoice() === 'system') apply('system');
  });
}
