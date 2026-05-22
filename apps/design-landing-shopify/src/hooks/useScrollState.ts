import { type RefObject, useEffect, useState } from "react";

export function useScrollState(
  threshold = 50,
  containerRef?: RefObject<HTMLElement | null>,
) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const container = containerRef?.current;

    const handleScroll = () =>
      setIsScrolled((container?.scrollTop ?? window.scrollY) > threshold);

    const target = container ?? window;
    target.addEventListener("scroll", handleScroll, { passive: true });
    return () => target.removeEventListener("scroll", handleScroll);
  }, [threshold, containerRef]);

  return isScrolled;
}
