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
  /** Where the "Sport" button is now: the page may have scrolled since the click. */
  const buttonCentre = () => {
    const box = document.querySelector('a[href="/sport"]')?.getBoundingClientRect();
    return box && { x: Math.round(box.left + box.width / 2), y: Math.round(box.top + box.height / 2) };
  };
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
    const record = pick(sessionStorage.getItem(key), Date.now(), "/sport");
    if (!record) return;
    root.classList.add(ACTIVE);
    const centre = buttonCentre();
    if (!centre) return;
    sessionStorage.setItem(key, JSON.stringify({ ...record, ...centre }));
    sessionStorage.setItem(originKey, JSON.stringify(centre));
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
        const frames = () => {
          const { x, y } = (!entering && buttonCentre()) || record;
          const closed = `circle(0px at ${x}px ${y}px)`;
          const open = `circle(${radius(x, y, innerWidth, innerHeight)}px at ${x}px ${y}px)`;
          return { clipPath: entering ? [closed, open] : [open, closed] };
        };
        const animation = root.animate(
          frames(),
          {
            duration: entering ? 700 : 600,
            easing: "cubic-bezier(.7, 0, .2, 1)",
            fill: "both",
            pseudoElement: entering ? "::view-transition-new(root)" : "::view-transition-old(root)",
          },
        );
        if (entering) return;
        // Scrolling moves the button, so the circle has to close in on its new place.
        const follow = () => (animation.effect as KeyframeEffect).setKeyframes(frames());
        addEventListener("scroll", follow, { passive: true });
        const unfollow = () => removeEventListener("scroll", follow);
        transition.finished.then(unfollow, unfollow);
      })
      .catch(() => {});
    const cleanUp = () => root.classList.remove(ACTIVE, LEAVING);
    transition.finished.then(cleanUp, cleanUp);
  });
}

/** Inline it in <head>: pagereveal fires before the first render, earlier than bundled JS loads. */
export const sportTransitionScript = `(${install.toString()})(${pickTransition.toString()}, ${circleRadius.toString()}, ${JSON.stringify(SPORT_TRANSITION_KEY)}, ${JSON.stringify(SPORT_ORIGIN_KEY)})`;
