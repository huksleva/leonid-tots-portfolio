/**
 * Chrome animates every ::view-transition-group through width and height.
 * Those properties cannot run on the compositor, so the shared previews
 * freeze while the new page hydrates and then jump to catch up.
 *
 * This swaps each group animation for a transform-only one that runs on the
 * GPU. A size change becomes a scale: the snapshots are sized from the
 * group's width, so scaling the group by oldWidth / newWidth shows the old
 * snapshot at its original size.
 *
 * Only the start is a keyframe. The browser keeps the group's own transform on
 * the live element, so an open end follows the page when it scrolls mid-flight:
 * a wheel turn, or the jump to an anchor after the first render.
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
        const style = getComputedStyle(root, pseudo);
        const scale = parseFloat(from.width) / parseFloat(style.width);
        // Scale around the group's top-left corner, whatever its transform-origin.
        const [x, y] = style.transformOrigin.split(" ").map(parseFloat);
        const resize = `translate(${-x}px, ${-y}px) scale(${scale}) translate(${x}px, ${y}px)`;

        root.animate(
          [{ offset: 0, transform: `${from.transform} ${resize}` }],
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
