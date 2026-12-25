/**
 * Motion foundation.
 * - Lenis is driven by gsap.ticker: the site has a single animation loop.
 * - ScrollTrigger updates on every Lenis scroll.
 * - With prefers-reduced-motion: reduce there is no Lenis and no movement.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

/** Shared timing. Use these values in every animation. */
export const motion = {
  fast: 0.3,
  normal: 0.7,
  slow: 1.2,
  ease: 'power3.out',
  stagger: 0.08,
} as const;

gsap.defaults({ duration: motion.normal, ease: motion.ease });
gsap.ticker.lagSmoothing(0);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis: Lenis | null = null;

const tick = (time: number) => {
  lenis?.raf(time * 1000);
};

export function prefersReducedMotion(): boolean {
  return reducedMotion.matches;
}

export function getLenis(): Lenis | null {
  return lenis;
}

function startLenis() {
  if (lenis) return;
  lenis = new Lenis({ autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  ScrollTrigger.refresh();
}

function stopLenis() {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
  ScrollTrigger.refresh();
}

/** Pause and resume page scrolling, e.g. while the mobile menu is open. */
export function lockScroll() {
  lenis?.stop();
  document.documentElement.classList.add('scroll-locked');
}

export function unlockScroll() {
  document.documentElement.classList.remove('scroll-locked');
  lenis?.start();
}

/** Move keyboard and screen-reader focus to a target after scrolling to it. */
function focusTarget(el: HTMLElement) {
  if (!el.hasAttribute('tabindex') && !el.matches('a, button, input, select, textarea')) {
    el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}

/** Smooth-scroll to an exact document Y position using Lenis (instant with reduced motion). */
export function scrollToY(y: number) {
  if (lenis) {
    lenis.scrollTo(y);
  } else {
    window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

/** Scroll to an element, clearing the sticky header. Smooth with Lenis, instant without. */
export function scrollToTarget(el: HTMLElement) {
  const header = document.querySelector<HTMLElement>('[data-header-bar]');
  const offset = -(header?.offsetHeight ?? 80);
  if (lenis) {
    lenis.scrollTo(el, { offset, onComplete: () => focusTarget(el) });
  } else {
    el.scrollIntoView({ block: 'start' });
    focusTarget(el);
  }
}

function onAnchorClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
  if (!link) return;
  const rawHref = link.getAttribute('href') ?? '';
  let url: URL;
  try {
    url = new URL(rawHref, location.href);
  } catch {
    return;
  }
  if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) {
    return;
  }
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  history.pushState(null, '', url.hash);
  scrollToTarget(target);
}

export function initMotion() {
  if (!reducedMotion.matches) startLenis();
  reducedMotion.addEventListener('change', (e) => (e.matches ? stopLenis() : startLenis()));
  document.addEventListener('click', onAnchorClick);
}
