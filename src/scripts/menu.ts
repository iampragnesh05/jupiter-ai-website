/**
 * Mobile menu (below 1024px).
 * - The toggle button sets aria-expanded and aria-controls.
 * - While the menu is open, the rest of the page is inert, which keeps focus inside.
 * - Esc closes it and returns focus to the toggle.
 * - Choosing a link closes the menu; motion.ts then scrolls to the target.
 */
import { lockScroll, unlockScroll } from './motion';

export function initMenu(refreshHeaderTheme: () => void) {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = document.getElementById('site-menu');
  if (!header || !toggle || !panel) return;

  const label = toggle.querySelector<HTMLElement>('[data-menu-label]');
  const outside = Array.from(document.querySelectorAll<HTMLElement>('[data-inert-when-menu]'));
  const desktop = window.matchMedia('(min-width: 1024px)');
  let isOpen = false;

  const open = () => {
    isOpen = true;
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (label) label.textContent = 'Close';
    header.dataset.menuOpen = 'true';
    header.dataset.theme = 'paper';
    outside.forEach((el) => (el.inert = true));
    lockScroll();
    panel.querySelector<HTMLElement>('a')?.focus();
  };

  const close = (returnFocus = true) => {
    if (!isOpen) return;
    isOpen = false;
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (label) label.textContent = 'Menu';
    delete header.dataset.menuOpen;
    outside.forEach((el) => (el.inert = false));
    unlockScroll();
    refreshHeaderTheme();
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => (isOpen ? close() : open()));

  panel.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) close(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) close();
  });

  desktop.addEventListener('change', (e) => {
    if (e.matches) close(false);
  });
}
