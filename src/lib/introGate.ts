/**
 * The intro animation starts only after hydration, so on a cold first visit
 * the server-rendered hero was already on screen and then jumped back to the
 * start of the animation. This script runs in <head> before the first paint
 * and hides the hero and header until IntroPreview takes over.
 *
 * If the page never hydrates, the fallback timer shows the content anyway.
 */
export const INTRO_PENDING_CLASS = "intro-pending";

const FALLBACK_MS = 4000;

function hideHeroUntilIntro(className: string, fallbackMs: number) {
  const root = document.documentElement;
  if (location.pathname !== "/" || location.hash) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  root.classList.add(className);
  setTimeout(() => root.classList.remove(className), fallbackMs);
}

export const introGateScript = `(${hideHeroUntilIntro.toString()})(${JSON.stringify(INTRO_PENDING_CLASS)}, ${FALLBACK_MS})`;
