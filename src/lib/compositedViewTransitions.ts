/**
 * Chrome animates every ::view-transition-group through width and height.
 * Those properties cannot run on the compositor, so the shared previews
 * freeze while the new page hydrates and then jump to catch up.
 *
 * This swaps each group animation for a transform-only one that runs on the
 * GPU. A size change becomes a scale: the snapshots are sized from the
 * group's width, so scaling the group by oldWidth / newWidth shows the old
 * snapshot at its original size.
 */
function makeViewTransitionsComposited() {
  addEventListener("pagereveal", (event) => {
    const transition = (event as PageRevealEvent).viewTransition;
    if (!transition) return;

    transition.ready.then(() => {
      const root = document.documentElement;
      for (const animation of document.getAnimations()) {
        const effect = animation.effect;
        if (!(effect instanceof KeyframeEffect)) continue;
        const pseudo = effect.pseudoElement;
        if (!pseudo?.startsWith("::view-transition-group(")) continue;

        const [from] = effect.getKeyframes();
        if (typeof from?.width !== "string" || typeof from.transform !== "string") continue;

        const { duration, delay } = effect.getTiming();
        // Without the animation the computed style is the group's final state.
        animation.cancel();
        const end = getComputedStyle(root, pseudo);
        const scale = parseFloat(from.width) / parseFloat(end.width);
        // Scale around the group's top-left corner, whatever its transform-origin.
        const [x, y] = end.transformOrigin.split(" ").map(parseFloat);
        const around = (s: number) => `translate(${-x}px, ${-y}px) scale(${s}) translate(${x}px, ${y}px)`;
        const endTransform = end.transform === "none" ? "matrix(1, 0, 0, 1, 0, 0)" : end.transform;

        root.animate(
          [{ transform: `${from.transform} ${around(scale)}` }, { transform: `${endTransform} ${around(1)}` }],
          { pseudoElement: pseudo, duration, delay, easing: from.easing, fill: "backwards" },
        );
      }
    }, () => {
      // The browser skipped the transition: there is nothing to animate.
    });
  });
}

/** Inline it in <head>: pagereveal fires before the first render, earlier than bundled JS loads. */
export const compositedViewTransitionsScript = `(${makeViewTransitionsComposited.toString()})()`;
