"use client";

import { useEffect, useState } from "react";

type Point = { x: number; y: number };
type Direction = "neutral" | "up" | "down";

// Distance from the anchor (px) where the page does not scroll yet.
const DEAD_ZONE = 12;
// Scroll speed per frame for each pixel the cursor is beyond the dead zone.
const SPEED = 0.15;

const INTERACTIVE = "a, button, input, textarea, select, label, [contenteditable]";

function setCursor(direction: Direction | null) {
  const root = document.documentElement;
  if (direction) root.dataset.autoscroll = direction;
  else delete root.dataset.autoscroll;
}

/**
 * Browsers draw the middle-click autoscroll cursor themselves and ignore CSS,
 * so we replace native autoscroll with our own to show custom cursors.
 */
export default function MiddleClickScroll() {
  const [origin, setOrigin] = useState<Point | null>(null);

  useEffect(() => {
    if (origin) return;

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 1) return;
      if ((e.target as Element).closest(INTERACTIVE)) return;
      if (document.documentElement.scrollHeight <= window.innerHeight) return;
      e.preventDefault();
      setOrigin({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [origin]);

  useEffect(() => {
    if (!origin) return;

    let pointerY = origin.y;
    let dragged = false;
    let frame = 0;
    const stop = () => setOrigin(null);

    const tick = () => {
      const offset = pointerY - origin.y;
      if (Math.abs(offset) <= DEAD_ZONE) {
        setCursor("neutral");
      } else {
        setCursor(offset < 0 ? "up" : "down");
        window.scrollBy(0, (offset - Math.sign(offset) * DEAD_ZONE) * SPEED);
      }
      frame = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerY = e.clientY;
      if (Math.abs(pointerY - origin.y) > DEAD_ZONE) dragged = true;
    };

    // Holding the wheel and dragging ends on release; a short click keeps
    // autoscroll on until the next click — the same as native behaviour.
    const onMouseUp = (e: MouseEvent) => {
      if (e.button === 1 && dragged) stop();
    };

    const onMouseDown = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      stop();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") stop();
    };

    frame = requestAnimationFrame(tick);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mousedown", onMouseDown, true);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("blur", stop);

    return () => {
      cancelAnimationFrame(frame);
      setCursor(null);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mousedown", onMouseDown, true);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("wheel", stop);
      window.removeEventListener("blur", stop);
    };
  }, [origin]);

  if (!origin) return null;

  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className="pointer-events-none fixed z-100 -translate-x-1/2 -translate-y-1/2 fill-zinc-900 stroke-white opacity-70 dark:fill-white dark:stroke-black/40"
      style={{ left: origin.x, top: origin.y }}
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 2 L16.5 7.5 H7.5 Z" />
      <path d="M12 22 L7.5 16.5 H16.5 Z" />
    </svg>
  );
}
