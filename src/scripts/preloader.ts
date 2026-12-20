/**
 * Jupiter intro. Loaded only when the inline <head> script added html.intro.
 *
 * 1 Type     "Get known." / "Get trusted." types smoothly as sunlight and moons emerge
 * 2 Enter    camera flies into the red spot; flat --accent at 1.4s
 * 3 Land     the orange becomes the logo oval (-14deg) and lands on the header "i" in 0.8s
 * 4 Arrive   2s later the Jupiter symbol rises into the hero over 1.2s
 *
 * Everything runs on gsap.ticker: the site keeps a single animation loop.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis, lockScroll, motion, prefersReducedMotion, unlockScroll } from './motion';
import { createPlanet } from './planet';

const SEEN_KEY = 'jupiter:intro-seen';
const ENTER_SECONDS = 1.4;
const LAND_SECONDS = 0.8;
const ARRIVE_DELAY = 2;
const ARRIVE_SECONDS = 1.2;
const FIRST_STOP_PAUSE = 420;
const WORD_PAUSE = 240;

type Phase = 'begin' | 'typing' | 'ready' | 'enter' | 'land' | 'arrive' | 'done';

interface TypeEvent {
  at: number; // ms from typing start
  kind: 'char' | 'space';
  el: HTMLElement; // the letter, or (space) the next letter, for the cursor
}

interface CharBox {
  xBefore: number;
  xAfter: number;
  y: number;
  h: number;
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Runs fn after ms of real time, checked on gsap.ticker (no extra loop). Returns a cancel function. */
function after(ms: number, fn: () => void): () => void {
  const at = performance.now() + ms;
  const check = () => {
    if (performance.now() >= at) {
      gsap.ticker.remove(check);
      fn();
    }
  };
  gsap.ticker.add(check);
  return () => gsap.ticker.remove(check);
}

const charDelay = () => 75 + Math.random() * 35;

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* private mode: the intro may show again, which is fine */
  }
}

export function initPreloader() {
  const root = document.documentElement;
  const intro = document.getElementById('intro');
  const canvas = intro?.querySelector<HTMLCanvasElement>('.intro__sky');
  const planet = canvas ? createPlanet(canvas) : null;

  if (!intro || !canvas || !planet) {
    root.classList.remove('intro');
    intro?.remove();
    return;
  }

  const $ = <T extends HTMLElement>(sel: string) => intro.querySelector<T>(sel)!;
  const quote = $('[data-quote]');
  const cursor = $('[data-cursor]');
  const enterBtn = $<HTMLButtonElement>('[data-enter]');
  const skipBtn = $<HTMLButtonElement>('[data-intro-skip]');
  const fading = Array.from(intro.querySelectorAll<HTMLElement>('[data-intro-fade]'));
  const outside = Array.from(
    document.querySelectorAll<HTMLElement>('[data-inert-when-menu], [data-site-header]'),
  );
  const hero = document.getElementById('hero');
  const reveal = Array.from(document.querySelectorAll<HTMLElement>('[data-intro-reveal]'));
  const heroPlanet = document.querySelector<HTMLElement>('[data-hero-planet]');
  const headerDot = document.querySelector<SVGPathElement>('.site-header .wm-dot');

  const reduced = prefersReducedMotion();
  let phase: Phase = 'begin';
  let fontsReadyFlag = false;
  let p = 0; // light shown
  let pTarget = 0; // smooth target light
  let T = 0; // seconds, cloud drift
  let typeClock = 0;
  let typeIndex = 0;
  let exitClock = 0; // seconds since Enter
  let enterAt = 0;
  let ticking = false;
  let blob: SVGSVGElement | null = null;
  const timers: Array<gsap.core.Tween | gsap.core.Timeline> = [];
  const cancels: Array<() => void> = [];

  /* ---------- letters ---------- */
  const lines = Array.from(quote.querySelectorAll<HTMLElement>('[data-line]'));
  const chars: HTMLElement[][] = lines.map((line) => {
    const text = line.textContent ?? '';
    line.textContent = '';
    return [...text].map((ch) => {
      const span = document.createElement('span');
      span.className = 'ch';
      span.textContent = ch;
      line.append(span);
      return span;
    });
  });

  const events: TypeEvent[] = [];
  {
    let at = 0;
    let firstStop = false;
    chars.forEach((line, li) => {
      line.forEach((el, ci) => {
        const ch = el.textContent ?? '';
        if (ch === ' ') return; // spaces are typed after the word pause below
        if (events.length > 0) at += charDelay();
        const next = line[ci + 1];
        const wordEnd = !next || next.textContent === ' ';
        events.push({ at, kind: 'char', el });
        const isLast = li === chars.length - 1 && ci === line.length - 1;
        if (wordEnd && !isLast) {
          at += ch === '.' && !firstStop ? FIRST_STOP_PAUSE : WORD_PAUSE;
          if (ch === '.') firstStop = true;
          at += charDelay();
          // the space (or line break) moves the cursor to the next word
          const nextLetter = next ? line[ci + 2] : chars[li + 1][0];
          events.push({ at, kind: 'space', el: nextLetter });
        }
      });
    });
  }
  const totalTypingMs = events.length ? events[events.length - 1].at : 1;

  // Cache character positions after fonts load (and on resize) to avoid reflows inside tick.
  const boxes = new Map<HTMLElement, CharBox>();
  const measureChars = () => {
    boxes.clear();
    for (const line of chars) {
      for (const el of line) {
        boxes.set(el, {
          xBefore: el.offsetLeft,
          xAfter: el.offsetLeft + el.offsetWidth,
          y: el.offsetTop + el.offsetHeight * 0.08,
          h: el.offsetHeight * 0.84,
        });
      }
    }
  };

  let cursorAt: { el: HTMLElement; after: boolean } = { el: chars[0][0], after: false };
  const placeCursor = (el: HTMLElement, afterWord: boolean) => {
    const b = boxes.get(el);
    const x = b ? (afterWord ? b.xAfter : b.xBefore) : el.offsetLeft + (afterWord ? el.offsetWidth : 0);
    const y = b ? b.y : el.offsetTop + el.offsetHeight * 0.08;
    const h = b ? b.h : el.offsetHeight * 0.84;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    cursor.style.height = `${h}px`;
  };

  /* ---------- page state ---------- */
  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  getLenis()?.scrollTo(0, { immediate: true, force: true });
  lockScroll();
  outside.forEach((el) => (el.inert = true));
  intro.classList.add('is-open');
  root.classList.add('intro-ready');

  /* preload fonts and hero symbol in the background */
  const fontsReady = Promise.race([document.fonts.ready.then(() => undefined), wait(1800)]);
  if (heroPlanet instanceof HTMLImageElement) void heroPlanet.decode?.().catch(() => {});

  /* ---------- loop (planet movement + typing share this single tick) ---------- */
  const tick = (_time: number, deltaMs: number) => {
    const dt = Math.min(deltaMs / 1000, 0.05);

    // Hold planet completely still with no text until ready to start moving & typing together
    if (phase === 'begin') {
      if (!fontsReadyFlag) {
        planet.frame(0, { p: 0, exit: 0, t: 0, sway: false });
        return;
      }
      measureChars();
      cursor.hidden = false;
      placeCursor(chars[0][0], false);
      phase = 'typing';
    }

    T += dt;
    if (phase === 'typing') {
      typeClock += dt * 1000;
      while (typeIndex < events.length && events[typeIndex].at <= typeClock) {
        fire(events[typeIndex++]);
      }
      const progress = Math.min(1, typeClock / totalTypingMs);
      pTarget = progress;
      enterBtn.style.setProperty('--p', progress.toFixed(4));
      if (typeIndex >= events.length) typingDone();
    }
    const damp = phase === 'enter' ? 12 : 4.5;
    p += (pTarget - p) * (1 - Math.exp(-dt * damp));
    if (phase === 'enter') {
      exitClock = (performance.now() - enterAt) / 1000;
      if (exitClock >= ENTER_SECONDS) {
        planet.frame(dt, { p: 1, exit: 1, t: T, sway: true });
        land();
        return;
      }
    }
    planet.frame(dt, { p, exit: exitClock / ENTER_SECONDS, t: T, sway: phase !== 'typing' });
  };

  const startLoop = () => {
    if (ticking) return;
    ticking = true;
    gsap.ticker.add(tick);
  };

  const stopPlanet = () => {
    if (ticking) gsap.ticker.remove(tick);
    ticking = false;
    planet.destroy();
  };

  const onResize = () => {
    planet.resize();
    measureChars();
    placeCursor(cursorAt.el, cursorAt.after);
    if (!ticking && phase !== 'done') planet.frame(0, { p, exit: 0, t: T, sway: false });
  };
  window.addEventListener('resize', onResize);

  /* ---------- step 1: typing ---------- */
  function fire(ev: TypeEvent) {
    if (ev.kind === 'char') {
      ev.el.classList.add('is-typed');
      cursorAt = { el: ev.el, after: true };
      placeCursor(ev.el, true);
    } else {
      cursorAt = { el: ev.el, after: false };
      placeCursor(ev.el, false);
    }
  }

  function typingDone() {
    if (phase !== 'typing') return;
    phase = 'ready';
    pTarget = 1;
    cursor.classList.add('is-blinking');
    enterBtn.style.setProperty('--p', '1');
    enterBtn.classList.add('is-ready');
    enterBtn.setAttribute('aria-disabled', 'false');
  }

  /* ---------- step 2: enter ---------- */
  function enter() {
    if (phase !== 'ready' || enterBtn.getAttribute('aria-disabled') === 'true') return;
    if (reduced) {
      skip();
      return;
    }
    phase = 'enter';
    pTarget = 1;
    exitClock = 0;
    enterAt = performance.now();
    cursor.classList.remove('is-blinking');
    timers.push(gsap.to(fading, { opacity: 0, duration: motion.fast, ease: 'none' }));
  }

  /* ---------- step 3: the dot lands ---------- */
  function measureDot() {
    if (!headerDot) return null;
    const box = headerDot.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const ctm = headerDot.getScreenCTM();
    const len = headerDot.getTotalLength();
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 72; i++) {
      const pt = headerDot.getPointAtLength((len * i) / 72);
      const sp = ctm ? new DOMPoint(pt.x, pt.y).matrixTransform(ctm) : pt;
      pts.push([sp.x - cx, sp.y - cy]);
    }
    // principal axis = tilt of the oval (about -14deg)
    let sxx = 0;
    let syy = 0;
    let sxy = 0;
    for (const [x, y] of pts) {
      sxx += x * x;
      syy += y * y;
      sxy += x * y;
    }
    const angle = 0.5 * Math.atan2(2 * sxy, sxx - syy);
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    let a = 0;
    let b = 0;
    for (const [x, y] of pts) {
      a = Math.max(a, Math.abs(x * c + y * s));
      b = Math.max(b, Math.abs(-x * s + y * c));
    }
    return { cx, cy, a, b, angle };
  }

  function land() {
    phase = 'land';
    const W = innerWidth;
    const H = innerHeight;
    const dot = measureDot();

    const logo = headerDot?.ownerSVGElement;
    if (dot && logo) {
      const r = logo.getBoundingClientRect();
      const fly = logo.cloneNode(true) as SVGSVGElement;
      fly.querySelector('.wm-text')?.remove();
      fly.removeAttribute('role');
      fly.removeAttribute('aria-label');
      fly.setAttribute('aria-hidden', 'true');
      fly.classList.add('intro-blob');
      fly.querySelector<SVGPathElement>('.wm-dot')?.style.setProperty('opacity', '1');
      Object.assign(fly.style, {
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        transformOrigin: `${dot.cx - r.left}px ${dot.cy - r.top}px`,
      });
      document.body.append(fly);
      blob = fly;
    }
    stopPlanet();
    window.removeEventListener('resize', onResize);
    intro!.remove();

    outside.forEach((el) => (el.inert = false));
    timers.push(
      gsap.fromTo(
        reveal,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: motion.normal,
          stagger: motion.stagger,
          delay: 0.15,
          ease: motion.ease,
        },
      ),
    );

    if (!blob || !dot) {
      landed();
      return;
    }

    const cos = Math.cos(dot.angle);
    const sin = Math.sin(dot.angle);
    let cover = 0;
    for (const [dx, dy] of [
      [-W / 2, -H / 2],
      [W / 2, -H / 2],
      [-W / 2, H / 2],
      [W / 2, H / 2],
    ]) {
      const lx = dx * cos + dy * sin;
      const ly = -dx * sin + dy * cos;
      cover = Math.max(cover, (lx / dot.a) ** 2 + (ly / dot.b) ** 2);
    }
    const s0 = Math.sqrt(cover) * 1.02;
    const x0 = W / 2 - dot.cx;
    const y0 = H / 2 - dot.cy;
    const el = blob;
    gsap.set(el, { x: x0, y: y0, scale: s0 });
    const k = { v: 0 };
    timers.push(
      gsap.to(k, {
        v: 1,
        duration: LAND_SECONDS,
        ease: 'power3.inOut',
        onUpdate: () => {
          const e = k.v;
          gsap.set(el, { x: x0 * (1 - e), y: y0 * (1 - e), scale: Math.pow(s0, 1 - e) });
        },
        onComplete: () => {
          gsap.set(el, { clearProps: 'transform' });
          landed();
        },
      }),
    );
  }

  function landed() {
    if (headerDot) headerDot.style.opacity = '1';
    blob?.remove();
    blob = null;
    finishPage();
    phase = 'arrive';
    cancels.push(after(ARRIVE_DELAY * 1000, arrive));
  }

  /* ---------- step 4: the planet arrives ---------- */
  function arrive() {
    if (heroPlanet) {
      timers.push(
        gsap.fromTo(
          heroPlanet,
          { opacity: 0, y: 96 },
          { opacity: 1, y: 0, duration: ARRIVE_SECONDS, ease: motion.ease, onComplete: done },
        ),
      );
    } else done();
  }

  function done() {
    phase = 'done';
    root.classList.remove('intro', 'intro-ready');
    gsap.set([...reveal, heroPlanet].filter(Boolean), { clearProps: 'opacity,transform' });
    if (headerDot) headerDot.style.removeProperty('opacity');
    cleanupListeners();
    window.dispatchEvent(new CustomEvent('jupiter:intro-closed'));
  }

  /* ---------- after: scroll, focus, seen ---------- */
  let pageFinished = false;
  function finishPage() {
    if (pageFinished) return;
    pageFinished = true;
    markSeen();
    unlockScroll();
    ScrollTrigger.refresh();
    hero?.focus({ preventScroll: true });
  }

  /* ---------- skip, Escape and reduced motion ---------- */
  function skip() {
    if (phase === 'done') return;
    phase = 'done';
    timers.forEach((t) => t.kill());
    cancels.forEach((c) => c());
    outside.forEach((el) => (el.inert = false));
    if (headerDot) headerDot.style.removeProperty('opacity');
    gsap.set([...reveal, heroPlanet].filter(Boolean), { clearProps: 'opacity,transform' });
    root.classList.remove('intro', 'intro-ready');
    const layers = [intro!.isConnected ? intro : null, blob].filter(Boolean) as HTMLElement[];
    if (layers.length) {
      gsap.to(layers, {
        opacity: 0,
        duration: motion.fast,
        ease: 'none',
        onComplete: () => {
          stopPlanet();
          layers.forEach((l) => l.remove());
          blob = null;
          window.dispatchEvent(new CustomEvent('jupiter:intro-closed'));
        },
      });
    } else {
      stopPlanet();
      window.dispatchEvent(new CustomEvent('jupiter:intro-closed'));
    }
    window.removeEventListener('resize', onResize);
    finishPage();
    cleanupListeners();
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && phase !== 'done' && phase !== 'arrive') skip();
    if (e.key === 'Tab' && intro!.isConnected && phase !== 'land') {
      const items = Array.from(intro!.querySelectorAll<HTMLElement>('button')).filter(
        (b) => !b.hidden && b.tabIndex >= 0 && b.offsetParent !== null,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !intro!.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !intro!.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  function cleanupListeners() {
    document.removeEventListener('keydown', onKey);
  }

  enterBtn.addEventListener('click', enter);
  skipBtn.addEventListener('click', skip);
  document.addEventListener('keydown', onKey);

  /* ---------- start ---------- */
  if (reduced) {
    chars.flat().forEach((c) => c.classList.add('is-typed'));
    p = pTarget = 1;
    enterBtn.style.setProperty('--p', '1');
    enterBtn.classList.add('is-ready');
    enterBtn.setAttribute('aria-disabled', 'false');
    phase = 'ready';
    planet.frame(0, { p: 1, exit: 0, t: 0, sway: false });
    canvas.classList.add('is-ready');
    enterBtn.focus();
  } else {
    planet.frame(0, { p: 0, exit: 0, t: 0, sway: false });
    requestAnimationFrame(() => canvas.classList.add('is-ready'));
    startLoop();
    void fontsReady.then(() => {
      fontsReadyFlag = true;
    });
  }
}
