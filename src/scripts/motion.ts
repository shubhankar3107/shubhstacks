let revealObserver: IntersectionObserver | null = null;
const activeIntervals: number[] = [];

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function cleanupMotion(): void {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }
  while (activeIntervals.length > 0) {
    const id = activeIntervals.pop();
    if (id !== undefined) window.clearInterval(id);
  }
}

function initScrollReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!targets.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  targets.forEach((el) => revealObserver?.observe(el));
}

function initSpotlights(): void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cards = document.querySelectorAll<HTMLElement>('[data-spotlight]');
  cards.forEach((card) => {
    if (card.dataset.spotlightBound === 'true') return;
    card.dataset.spotlightBound = 'true';

    let rafId = 0;
    card.addEventListener('pointermove', (e: PointerEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  });
}

function initHeroTickers(): void {
  const tickers = document.querySelectorAll<HTMLElement>('[data-ticker]');
  if (!tickers.length) return;

  tickers.forEach((ticker) => {
    const items = Array.from(ticker.querySelectorAll<HTMLElement>('.ticker-item'));
    if (items.length <= 1) return;

    let current = 0;
    let paused = false;

    items.forEach((item, idx) => {
      item.classList.toggle('is-active', idx === 0);
      item.classList.remove('is-exit');
    });

    if (prefersReducedMotion()) return;

    ticker.addEventListener('mouseenter', () => {
      paused = true;
    });
    ticker.addEventListener('mouseleave', () => {
      paused = false;
    });

    const intervalId = window.setInterval(() => {
      if (paused) return;
      const prev = items[current];
      current = (current + 1) % items.length;
      const next = items[current];

      prev.classList.remove('is-active');
      prev.classList.add('is-exit');

      next.classList.remove('is-exit');
      next.classList.add('is-active');

      window.setTimeout(() => {
        prev.classList.remove('is-exit');
      }, 420);
    }, 2800);

    activeIntervals.push(intervalId);
  });
}

export function initAllMotion(): void {
  cleanupMotion();
  initScrollReveals();
  initSpotlights();
  initHeroTickers();
}

const win = window as Window & { __shubhMotionBound?: boolean };
if (!win.__shubhMotionBound) {
  win.__shubhMotionBound = true;
  document.addEventListener('astro:before-swap', cleanupMotion);
  document.addEventListener('astro:page-load', initAllMotion);
}
