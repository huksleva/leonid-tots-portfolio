"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { flapFrame, randomFlapChar } from "@/lib/flap";

type Props = {
  text: string;
  /** Read by screen readers instead of the text, for abbreviations. */
  label?: string;
  /** Milliseconds before the characters start to settle. */
  delay: number;
};

const DURATION = 600;
// New random characters every 50 ms: at 60 fps the tiles would only shimmer.
const TICK = 50;

/** Text that flips like a split-flap board on mount and on every new text, then stays. */
export default function FlapText({ text, label = text, delay }: Props) {
  const [frame, setFrame] = useState(text);
  // Only new text starts a flip: a changed delay alone must not replay it.
  const currentDelay = useEffectEvent(() => delay);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const delay = currentDelay();
    let raf = 0;
    let lastTick = -1;
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const tick = Math.floor(elapsed / TICK);
      if (tick !== lastTick) {
        lastTick = tick;
        setFrame(flapFrame(text, (elapsed - delay) / DURATION, randomFlapChar));
      }
      if (elapsed < delay + DURATION) raf = requestAnimationFrame(step);
      else setFrame(text);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text]);

  return (
    <>
      <span aria-hidden="true">{frame}</span>
      <span className="sr-only">{label}</span>
    </>
  );
}
