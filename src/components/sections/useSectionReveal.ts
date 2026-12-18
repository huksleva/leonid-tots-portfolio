import { useEffect, useRef } from "react";
import "./sectionReveal.css";

export default function useSectionReveal() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only stagger items that entered together. A slow scroll should never queue a whole section.
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      // Follow visual rows even when the responsive grid wraps differently.
      const left = Math.min(...visible.map(entry => entry.boundingClientRect.left));
      const top = Math.min(...visible.map(entry => entry.boundingClientRect.top));
      let factIndex = 0;
      visible.forEach(({ target, boundingClientRect: rect }) => {
        observer.unobserve(target);
        if (!(target instanceof HTMLElement)) return;
        const delay = root.id === "skills"
          ? (rect.left - left) * .18 + (rect.top - top) * .3
          : target.matches(".about-fact") ? factIndex++ * 60 : 0;
        target.style.setProperty("--reveal-delay", `${Math.min(240, delay)}ms`);
        target.dataset.reveal = "entered";
      });
    }, { rootMargin: "0px 0px -16px" });

    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(element => {
      element.dataset.reveal = "waiting";
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return section;
}
