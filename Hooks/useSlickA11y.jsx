import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR = 'a[href], button, input, select, textarea, [tabindex]';

function syncSlickSlides(root) {
  if (!root) return;
  const slides = root.querySelectorAll(".slick-slide");
  for (const slide of slides) {
    const hidden = slide.getAttribute("aria-hidden") === "true";
    slide.inert = hidden;
    const focusables = slide.querySelectorAll(FOCUSABLE_SELECTOR);
    for (const el of focusables) {
      if (hidden) {
        if (!el.hasAttribute("data-orig-tabindex")) {
          el.setAttribute("data-orig-tabindex", el.getAttribute("tabindex") ?? "");
        }
        if (el.getAttribute("tabindex") !== "-1") {
          el.setAttribute("tabindex", "-1");
        }
      } else if (el.hasAttribute("data-orig-tabindex")) {
        const orig = el.getAttribute("data-orig-tabindex");
        el.removeAttribute("data-orig-tabindex");
        if (orig === "") el.removeAttribute("tabindex");
        else el.setAttribute("tabindex", orig);
      }
    }
  }
}

export function useSlickA11y() {
  const containerRef = useRef(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    syncSlickSlides(root);

    const observer = new MutationObserver(() => syncSlickSlides(root));
    observer.observe(root, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-hidden", "class"],
    });

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
