import {
  SPORT_ORIGIN_KEY,
  SPORT_TRANSITION_KEY,
  circleRadius,
  pickTransition,
  type SportTransitionRecord,
} from "./sportTransition";

/**
 * Circle transition between the home page and /sport: the new page grows out
 * of the "Sport" button, and on the way back the sport page shrinks into it.
 * Only clip-path is animated, so the compositor runs it without jank.
 */
function install(
  pick: typeof pickTransition,
  radius: typeof circleRadius,
  key: string,
  originKey: string,
) {
  const root = document.documentElement;
  // Mutes the root cross-fade and other named elements for this transition only.
  const ACTIVE = "sport-transition";
  // Puts the old page above the new one so it can shrink away.
  const LEAVING = "sport-leaving";
  // Fills the circle with the button's colour before the page shows (sport.css).
  const FLASH = "sport-flash";
  // Matches the 900 ms flash animation, with a margin.
  const FLASH_MS = 1000;
  const isSportPage = () => /^\/sport\/?$/.test(location.pathname);

  addEventListener("pageswap", (event) => {
    const swap = event as PageSwapEvent;
    if (!swap.viewTransition) return;

    if (isSportPage()) {
      const target = swap.activation?.entry?.url;
      if (target && new URL(target).pathname !== "/") return;
      const origin = sessionStorage.getItem(originKey);
      if (!origin) return;
      const { x, y } = JSON.parse(origin) as Pick<SportTransitionRecord, "x" | "y">;
      const record: SportTransitionRecord = { direction: "leave", x, y, at: Date.now() };
      sessionStorage.setItem(key, JSON.stringify(record));
      return;
    }

    // The old snapshot is taken after this event: drop the archive's names from it.
    if (pick(sessionStorage.getItem(key), Date.now(), "/sport")) root.classList.add(ACTIVE);
  });

  addEventListener("pagereveal", (event) => {
    root.classList.remove(ACTIVE, LEAVING);
    const transition = (event as PageRevealEvent).viewTransition;
    const record = pick(sessionStorage.getItem(key), Date.now(), location.pathname);
    sessionStorage.removeItem(key);
    if (!transition || !record) return;

    const entering = record.direction === "enter";
    root.classList.add(ACTIVE);
    if (entering) {
      root.classList.add(FLASH);
      setTimeout(() => root.classList.remove(FLASH), FLASH_MS);
    } else {
      root.classList.add(LEAVING);
    }

    transition.ready
      .then(() => {
        const r = radius(record.x, record.y, innerWidth, innerHeight);
        const at = `at ${record.x}px ${record.y}px`;
        const closed = `circle(0px ${at})`;
        const open = `circle(${r}px ${at})`;
        root.animate(
          { clipPath: entering ? [closed, open] : [open, closed] },
          {
            duration: entering ? 700 : 600,
            easing: "cubic-bezier(.7, 0, .2, 1)",
            fill: "both",
            pseudoElement: entering ? "::view-transition-new(root)" : "::view-transition-old(root)",
          },
        );
      })
      .catch(() => {});
    const cleanUp = () => root.classList.remove(ACTIVE, LEAVING);
    transition.finished.then(cleanUp, cleanUp);
  });
}

/** Inline it in <head>: pagereveal fires before the first render, earlier than bundled JS loads. */
export const sportTransitionScript = `(${install.toString()})(${pickTransition.toString()}, ${circleRadius.toString()}, ${JSON.stringify(SPORT_TRANSITION_KEY)}, ${JSON.stringify(SPORT_ORIGIN_KEY)})`;
