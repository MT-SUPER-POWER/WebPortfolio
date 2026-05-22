import { type RefObject, useEffect } from "react";

interface SectionSnapScrollOptions {
  sectionIds: string[];
  threshold?: number;
  lockDuration?: number;
  containerRef?: RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'input, textarea, select, button, a[href], [contenteditable="true"]';

function isEditableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement && Boolean(target.closest(FOCUSABLE_SELECTOR))
  );
}

function canScrollInside(
  target: EventTarget | null,
  direction: number,
  container: HTMLElement,
) {
  if (!(target instanceof HTMLElement)) return false;

  let el: HTMLElement | null = target;
  while (el && el !== container) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === "auto" || overflowY === "scroll") &&
      el.scrollHeight > el.clientHeight;

    if (isScrollable) {
      const canScrollDown =
        el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      const canScrollUp = el.scrollTop > 1;
      if ((direction > 0 && canScrollDown) || (direction < 0 && canScrollUp)) {
        return true;
      }
    }

    el = el.parentElement;
  }

  return false;
}

function isOutsideSections(sections: HTMLElement[], container: HTMLElement) {
  if (sections.length === 0) return true;
  const first = sections[0];
  const last = sections[sections.length - 1];
  const cr = container.getBoundingClientRect();
  const scrollBottom = container.scrollTop + container.clientHeight;

  const firstTop =
    first.getBoundingClientRect().top - cr.top + container.scrollTop;
  const lastBottom =
    last.getBoundingClientRect().top -
    cr.top +
    container.scrollTop +
    last.offsetHeight;

  return container.scrollTop < firstTop - 2 || scrollBottom > lastBottom + 2;
}

function getNearestSectionIndex(
  sections: HTMLElement[],
  container: HTMLElement,
) {
  const viewportCenter = container.scrollTop + container.clientHeight / 2;
  const containerRect = container.getBoundingClientRect();
  let nearestIndex = 0;
  let nearestDistance = Number.POSITIVE_INFINITY;

  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    const sectionRect = section.getBoundingClientRect();
    const sectionTop =
      sectionRect.top - containerRect.top + container.scrollTop;
    const sectionCenter = sectionTop + section.offsetHeight / 2;
    const distance = Math.abs(sectionCenter - viewportCenter);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestIndex = i;
    }
  }

  return nearestIndex;
}

export function useSectionSnapScroll({
  sectionIds,
  threshold = 90,
  lockDuration = 850,
  containerRef,
}: SectionSnapScrollOptions) {
  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length < 2) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const scrollBehavior: ScrollBehavior = prefersReducedMotion
      ? "auto"
      : "smooth";

    let isLocked = false;
    let wheelDelta = 0;
    let wheelResetTimer: number | undefined;
    let lockTimer: number | undefined;
    let touchStartY: number | null = null;
    let touchConsumed = false;

    const clearWheelResetTimer = () => {
      if (wheelResetTimer) {
        window.clearTimeout(wheelResetTimer);
        wheelResetTimer = undefined;
      }
    };

    const releaseLock = () => {
      if (lockTimer) window.clearTimeout(lockTimer);
      lockTimer = window.setTimeout(
        () => {
          isLocked = false;
        },
        prefersReducedMotion ? 80 : lockDuration,
      );
    };

    const moveToSection = (direction: number) => {
      const currentIndex = getNearestSectionIndex(sections, container);
      const nextIndex = Math.min(
        Math.max(currentIndex + direction, 0),
        sections.length - 1,
      );

      if (nextIndex === currentIndex) return;

      isLocked = true;
      wheelDelta = 0;
      clearWheelResetTimer();
      sections[nextIndex].scrollIntoView({
        behavior: scrollBehavior,
        block: "start",
      });
      releaseLock();
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX))
        return;

      const direction = Math.sign(event.deltaY);
      if (canScrollInside(event.target, direction, container)) return;
      if (isLocked || direction === 0) return;
      if (isOutsideSections(sections, container)) return;

      const currentIndex = getNearestSectionIndex(sections, container);
      const atBoundary =
        (currentIndex === 0 && direction < 0) ||
        (currentIndex === sections.length - 1 && direction > 0);

      if (atBoundary) return;

      event.preventDefault();

      wheelDelta += event.deltaY;
      clearWheelResetTimer();
      wheelResetTimer = window.setTimeout(() => {
        wheelDelta = 0;
      }, 180);

      if (Math.abs(wheelDelta) >= threshold) {
        moveToSection(Math.sign(wheelDelta));
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? null;
      touchConsumed = false;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (touchStartY === null || isLocked || touchConsumed) return;

      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined) return;

      const deltaY = touchStartY - currentY;
      const direction = Math.sign(deltaY);
      if (canScrollInside(event.target, direction, container)) return;
      if (isOutsideSections(sections, container)) return;

      const currentIndex = getNearestSectionIndex(sections, container);
      const atBoundary =
        (currentIndex === 0 && direction < 0) ||
        (currentIndex === sections.length - 1 && direction > 0);

      if (atBoundary) return;

      event.preventDefault();
      if (Math.abs(deltaY) >= threshold && direction !== 0) {
        touchConsumed = true;
        moveToSection(direction);
      }
    };

    const handleTouchEnd = () => {
      touchStartY = null;
      touchConsumed = false;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target) || isLocked) return;

      const isSpaceDown = event.key === " " && !event.shiftKey;
      const isSpaceUp = event.key === " " && event.shiftKey;
      const nextKeys = ["ArrowDown", "PageDown"];
      const prevKeys = ["ArrowUp", "PageUp"];

      if (nextKeys.includes(event.key) || isSpaceDown) {
        event.preventDefault();
        moveToSection(1);
      }

      if (prevKeys.includes(event.key) || isSpaceUp) {
        event.preventDefault();
        moveToSection(-1);
      }

      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        isLocked = true;
        sections[
          event.key === "Home" ? 0 : sections.length - 1
        ]?.scrollIntoView({
          behavior: scrollBehavior,
          block: "start",
        });
        releaseLock();
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearWheelResetTimer();
      if (lockTimer) window.clearTimeout(lockTimer);
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sectionIds, threshold, lockDuration, containerRef]);
}
