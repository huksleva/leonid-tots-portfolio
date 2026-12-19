import { useEffect, type RefObject } from "react";

/**
 * Prefetches the page a link points to once the link scrolls near the
 * viewport. A plain <a> (not next/link) is used for the archive so the
 * browser's cross-document view transition runs; prefetching the HTML
 * makes that transition start without a network wait.
 */
export function usePrefetchOnApproach(linkRef: RefObject<HTMLAnchorElement | null>) {
  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;

    const hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.as = "document";
    hint.href = link.href;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        document.head.append(hint);
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(link);

    return () => {
      observer.disconnect();
      hint.remove();
    };
  }, [linkRef]);
}
