import { useEffect } from "react";

export function useRevealAnimation() {
  useEffect(() => {
    const cleanupTimers = new Set<number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          target.classList.add("is-revealed");
          observer.unobserve(target);
          const t = window.setTimeout(() => {
            cleanupTimers.delete(t);
            for (const el of target.querySelectorAll<HTMLElement>(
              ".reveal-item",
            )) {
              el.style.willChange = "auto";
            }
          }, 2600);
          cleanupTimers.add(t);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    for (const el of document.querySelectorAll(".reveal-section")) {
      observer.observe(el);
    }

    return () => {
      for (const t of cleanupTimers) clearTimeout(t);
      observer.disconnect();
    };
  }, []);
}
