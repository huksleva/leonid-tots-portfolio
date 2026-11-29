import { useEffect } from "react";
import { previewUrls } from "@/data/portfolio";

/**
 * Loads project images and video posters into the browser cache when the
 * page is idle, so the project modal opens with its preview already shown.
 * Videos are not preloaded: they are larger and start streaming on open.
 */
export function usePreloadPreviews() {
  useEffect(() => {
    const preload = () => {
      previewUrls.forEach((url) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = url;
      });
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(preload, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(preload, 1500);
    return () => clearTimeout(id);
  }, []);
}
