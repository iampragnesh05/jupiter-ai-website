import { initMotion } from './motion';
import { initHeaderTheme } from './header-theme';
import { initMenu } from './menu';

initMotion();
const refreshHeaderTheme = initHeaderTheme();
initMenu(refreshHeaderTheme);

try {
  sessionStorage.setItem('jupiter:last-path', location.pathname);
} catch {
  /* private mode */
}

window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    document.documentElement.classList.remove('intro', 'intro-ready');
    document.getElementById('intro')?.remove();
  }
});

// The intro code loads only when the inline <head> script chose to show it.
if (document.documentElement.classList.contains('intro')) {
  import('./preloader')
    .then((m) => m.initPreloader())
    .catch(() => document.documentElement.classList.remove('intro'));
}
