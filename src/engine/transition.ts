// Page transition: a solid panel wipes up over the page, the new page swaps underneath while
// covered, then the panel lifts off. Keeps navigation from being a hard cut between pages.
import { gsap } from './scroll';
import { ease, prefersReducedMotion } from './env';

const curtain = () => document.getElementById('curtain') as HTMLElement | null;
const panel = () => curtain()?.querySelector<HTMLElement>('.curtain__panel') ?? null;

export async function playLeave(): Promise<void> {
  const c = curtain();
  const p = panel();
  if (!c || !p) return;
  if (prefersReducedMotion()) {
    gsap.set(c, { autoAlpha: 1 });
    await gsap.to(c, { opacity: 1, duration: 0.15 });
    return;
  }
  gsap.set(c, { autoAlpha: 1 });
  await gsap.fromTo(p, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: ease.inOut });
}

export async function playEnter(): Promise<void> {
  const c = curtain();
  const p = panel();
  if (!c || !p) return;
  if (prefersReducedMotion()) {
    await gsap.to(c, { opacity: 0, duration: 0.15 });
    gsap.set(c, { autoAlpha: 0 });
    return;
  }
  await gsap.to(p, { yPercent: -100, duration: 0.6, ease: ease.inOut });
  gsap.set(c, { autoAlpha: 0 });
}
