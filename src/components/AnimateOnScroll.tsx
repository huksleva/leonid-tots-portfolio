"use client";

import { useEffect, useRef } from "react";
import "./animateOnScroll.css";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

/**
 * Fades content in when it scrolls into view.
 *
 * The server renders the content visible, so it shows before hydration and
 * without JS. Only content still below the viewport is hidden on mount:
 * hiding what is already on screen would flash and leave gaps after anchor
 * jumps or the return from the archive page.
 */
export default function AnimateOnScroll({ children, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.style.setProperty("--appear-delay", `${delay}ms`);
    el.dataset.appear = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      el.dataset.appear = "entered";
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`animate-on-scroll ${className}`}>
      {children}
    </div>
  );
}
