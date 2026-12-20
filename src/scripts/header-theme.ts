/**
 * Matches the header's colours to the chapter (or footer) behind it.
 * Every surface carries data-surface and data-theme.
 * No loop of its own: it reacts to scroll events, which Lenis also fires.
 */
export function initHeaderTheme(): () => void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return () => {};
  const surfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-surface]'));

  const update = () => {
    if (header.dataset.menuOpen === 'true') return;
    const line = header.offsetHeight / 2;
    let theme = surfaces[0]?.dataset.theme;
    for (const surface of surfaces) {
      const rect = surface.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line) {
        theme = surface.dataset.theme;
        break;
      }
    }
    if (theme && header.dataset.theme !== theme) header.dataset.theme = theme;
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
  return update;
}
