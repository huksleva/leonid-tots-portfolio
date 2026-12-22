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

const HERO_VISIBLE_KEY = "hero-visible";

function hideHeroUntilIntro(className: string, fallbackMs: number, heroVisibleKey: string) {
  const root = document.documentElement;

  addEventListener("pagehide", () => {
    const name = document.querySelector("#hero h1");
    const header = document.querySelector("body > header");
    if (!name || !header) return;
    const visible = name.getBoundingClientRect().top >= header.getBoundingClientRect().bottom;
    sessionStorage.setItem(heroVisibleKey, String(visible));
  });

  if (location.pathname !== "/") return;
  if (location.hash && location.hash !== "#hero") {
    // A link to a section opens the page away from the hero: no intro.
    // A reload with the hero on screen needs one, but the browser may jump to the
    // section instead of restoring the scroll position. Without the hash it cannot.
    const [navigation] = performance.getEntriesByType(
      "navigation",
    ) as PerformanceNavigationTiming[];
    const heroWasVisible = sessionStorage.getItem(heroVisibleKey) === "true";
    if (navigation?.type !== "reload" || !heroWasVisible) return;
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  root.classList.add(className);
  setTimeout(() => root.classList.remove(className), fallbackMs);
}

export const introGateScript = `(${hideHeroUntilIntro.toString()})(${JSON.stringify(INTRO_PENDING_CLASS)}, ${FALLBACK_MS}, ${JSON.stringify(HERO_VISIBLE_KEY)})`;
