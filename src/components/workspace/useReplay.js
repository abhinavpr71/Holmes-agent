import { useCallback, useEffect, useRef, useState } from "react";

const FINAL = {
  messages: 5,
  activity: 4,
  findings: 3,
  nodes: 5,
  lines: 5,
};

const EMPTY = {
  messages: 0,
  activity: 0,
  findings: 0,
  nodes: 0,
  lines: 0,
};

/*
 * One beat per entry. The delays are tuned so conversation cards arrive about
 * 700ms apart, the graph builds from nodes to lines, and findings come last.
 */
const TIMELINE = [
  { at: 100, patch: { messages: 1 } },
  { at: 380, patch: { activity: 1 } },
  { at: 800, patch: { messages: 2 } },
  { at: 1000, patch: { activity: 2 } },
  { at: 1500, patch: { messages: 3 } },
  { at: 1700, patch: { activity: 3 } },
  { at: 2200, patch: { messages: 4 } },
  { at: 2300, patch: { nodes: 1 } },
  { at: 2420, patch: { nodes: 2 } },
  { at: 2540, patch: { nodes: 3 } },
  { at: 2660, patch: { nodes: 4 } },
  { at: 2780, patch: { nodes: 5 } },
  { at: 2950, patch: { lines: 1 } },
  { at: 3070, patch: { lines: 2 } },
  { at: 3190, patch: { lines: 3 } },
  { at: 3310, patch: { lines: 4 } },
  { at: 3430, patch: { lines: 5 } },
  { at: 3480, patch: { activity: 4 } },
  { at: 3650, patch: { messages: 5 } },
  { at: 3980, patch: { findings: 1 } },
  { at: 4300, patch: { findings: 2 } },
  { at: 4620, patch: { findings: 3 } },
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function canAnimate() {
  return !prefersReducedMotion() && typeof IntersectionObserver !== "undefined";
}

/*
 * Start empty only when the reveal can actually run. Otherwise the complete
 * layout is the initial paint, so nothing is ever missing without animation.
 */
function initialState() {
  return canAnimate() ? EMPTY : FINAL;
}

export function useReplay(targetRef) {
  const [shown, setShown] = useState(initialState);
  const timersRef = useRef(new Set());

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current.clear();
  }, []);

  const showFinal = useCallback(() => {
    clearTimers();
    setShown(FINAL);
  }, [clearTimers]);

  const replay = useCallback(() => {
    if (prefersReducedMotion()) {
      showFinal();
      return;
    }

    clearTimers();

    /*
     * Schedule every beat before hiding anything. If timers are unavailable
     * the final layout is never replaced by an empty one.
     */
    try {
      TIMELINE.forEach(({ at, patch }) => {
        const id = window.setTimeout(() => {
          timersRef.current.delete(id);
          setShown((current) => ({ ...current, ...patch }));
        }, at);

        timersRef.current.add(id);
      });
    } catch {
      showFinal();
      return;
    }

    setShown(EMPTY);
  }, [clearTimers, showFinal]);

  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    if (!canAnimate()) return undefined;

    const node = targetRef.current;
    if (!node) return undefined;

    let played = false;
    let observer;

    try {
      observer = new IntersectionObserver(
        (entries) => {
          if (played || !entries.some((entry) => entry.isIntersecting)) return;
          played = true;
          observer.disconnect();
          replay();
        },
        { threshold: 0.35 },
      );
    } catch {
      showFinal();
      return undefined;
    }

    observer.observe(node);

    return () => observer.disconnect();
  }, [replay, showFinal, targetRef]);

  return { shown, replay };
}
