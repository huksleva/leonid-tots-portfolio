"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { INTRO_PENDING_CLASS } from "@/lib/introGate";

const variants = {
  type: "1 · Типографика",
  cinema: "3 · Кино",
};

export default function IntroPreview() {
  const [label, setLabel] = useState("");
  const replay = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const variant = process.env.NODE_ENV === "development"
      ? new URLSearchParams(location.search).get("intro")
      : null;
    const preview = variant === "type" || variant === "cinema";
    const root = document.documentElement;
    // The head script hid the hero before the first paint. Animations below
    // start in this same layout effect, so the hero never shows unanimated.
    const pending = root.classList.contains(INTRO_PENDING_CLASS);
    root.classList.remove(INTRO_PENDING_CLASS);
    if (!preview && !pending) return;
    const hero = document.querySelector<HTMLElement>("#hero");
    const header = document.querySelector("body > header");
    if (!hero || !header) return;
    const [hello, name, role, summary, actions] = Array.from(hero.children) as HTMLElement[];
    const elements = [hello, name, role, summary, actions];
    const originalAnimations = elements.map(element => element.style.animation);
    elements.forEach(element => { element.style.animation = "none"; });
    const originalTitle = document.title;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const running: Animation[] = [];
    const stop = () => running.splice(0).forEach(animation => animation.cancel());
    const move = (element: Element, frames: Keyframe[], duration: number, delay = 0) => {
      running.push(element.animate(frames, {
        duration, delay, easing: "cubic-bezier(.22,.76,.22,1)", fill: "backwards",
      }));
    };
    const rise = (element: Element, delay: number) => move(element, [
      { opacity: 0, transform: "translateY(16px)" },
      { opacity: 1, transform: "translateY(0)" },
    ], 520, delay);

    const play = () => {
      stop();
      if (document.hidden || motion.matches) return;
      const bounds = name.getBoundingClientRect();
      // The page may open scrolled: play while the name is still visible below the header.
      if (bounds.top < header.getBoundingClientRect().bottom) return;
      const center = innerHeight / 2 - bounds.top - bounds.height / 2;
      const scale = Math.min(1.6, (innerWidth - 32) / bounds.width);
      const start = `translateY(${center}px) scale(${scale})`;
      const end = "translateY(0) scale(1)";
      if (variant === "cinema") {
        move(hero, [
          { opacity: 0, transform: "scale(.88)", filter: "blur(12px)" },
          { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
        ], 1150);
        [role, summary, actions].forEach((element, i) => rise(element, 240 + i * 110));
      } else {
        move(name, [
          { clipPath: "inset(0 0 100%)", transform: start, opacity: 0 },
          { clipPath: "inset(-10%)", transform: start, opacity: 1, offset: .42 },
          { clipPath: "inset(-10%)", transform: start, opacity: 1, offset: .53 },
          { clipPath: "inset(-10%)", transform: end, opacity: 1 },
        ], 1120);
        const settle = 720;
        rise(hello, settle);
        rise(role, settle + 80);
        rise(summary, settle + 160);
        rise(actions, settle + 240);
      }
      move(header, [
        { opacity: 0, transform: "translateY(-100%)" },
        { opacity: 1, transform: "translateY(0)" },
      ], 550, variant === "cinema" ? 300 : 850);
    };

    replay.current = () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      play();
    };
    play();
    const frame = preview ? requestAnimationFrame(() => {
      setLabel(variants[variant]);
      document.title = variants[variant];
    }) : null;
    if (preview) document.addEventListener("visibilitychange", play);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", play);
      if (preview) document.title = originalTitle;
      elements.forEach((element, i) => { element.style.animation = originalAnimations[i]; });
      stop();
    };
  }, []);

  if (!label) return null;
  return (
    <button
      type="button"
      onClick={() => replay.current()}
      className="fixed right-4 bottom-4 z-40 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
    >
      {label} · ↻ Повторить
    </button>
  );
}
