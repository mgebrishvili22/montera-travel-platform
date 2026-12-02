import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function initSmoothScroll(): () => void {
  if (lenis) lenis.destroy();
  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  let rafId = 0;
  const raf = (time: number) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);

  // Glide anchor links (href="#...") through Lenis instead of jumping
  const onClick = (e: MouseEvent) => {
    const anchor = (e.target as HTMLElement).closest?.('a[href^="#"]') as
      | HTMLAnchorElement
      | null;
    if (!anchor) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash.length < 2) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -80 });
    else target.scrollIntoView({ behavior: 'smooth' });
  };
  document.addEventListener('click', onClick);

  return () => {
    cancelAnimationFrame(rafId);
    document.removeEventListener('click', onClick);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToTop(smooth = true) {
  if (lenis) {
    lenis.scrollTo(0, { immediate: !smooth });
  } else {
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  }
}
