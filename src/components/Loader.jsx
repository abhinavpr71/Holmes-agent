import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "@fontsource/julius-sans-one/latin-400.css";
import "../styles/loader.css";

const SESSION_KEY = "holmes-loaded";
const MIN_LOAD_TIME = 1600;
const MAX_LOAD_TIME = 4000;
const FADE_FALLBACK = 550;

function shouldShowLoader() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === null;
  } catch {
    return false;
  }
}

function rememberLoader() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage can be unavailable; the page should still work.
  }
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function decodeImage(image) {
  if (typeof image.decode === "function") {
    return image.decode().catch(() => {});
  }

  return Promise.resolve();
}

function waitForHeroImage() {
  const image = document.querySelector(".hero__image");

  if (!image) return Promise.resolve();
  if (image.complete) {
    return image.naturalWidth > 0 ? decodeImage(image) : Promise.resolve();
  }

  return new Promise((resolve) => {
    const finish = () => {
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", handleError);
      resolve();
    };

    const handleLoad = () => {
      decodeImage(image).then(finish);
    };

    const handleError = () => finish();

    image.addEventListener("load", handleLoad);
    image.addEventListener("error", handleError);
  });
}

export default function Loader() {
  const [show, setShow] = useState(shouldShowLoader);
  const [hiding, setHiding] = useState(false);
  const overlayRef = useRef(null);
  const finishedRef = useRef(false);

  useLayoutEffect(() => {
    if (!show) return undefined;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPadding = root.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;

    root.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      root.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPadding;
    };
  }, [show]);

  useEffect(() => {
    if (!show || finishedRef.current) return undefined;

    let cancelled = false;
    let minTimer;
    let forceTimer;

    const finish = () => {
      if (cancelled || finishedRef.current) return;
      finishedRef.current = true;
      setHiding(true);
    };

    const fontsReady =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    const minimumTime = new Promise((resolve) => {
      minTimer = window.setTimeout(resolve, MIN_LOAD_TIME);
    });

    Promise.allSettled([fontsReady, waitForHeroImage(), minimumTime]).then(
      () => {
        if (!cancelled) finish();
      },
    );

    forceTimer = window.setTimeout(finish, MAX_LOAD_TIME);

    return () => {
      cancelled = true;
      clearTimeout(minTimer);
      clearTimeout(forceTimer);
    };
  }, [show]);

  useEffect(() => {
    if (!show || !hiding) return undefined;

    const overlay = overlayRef.current;
    if (!overlay) return undefined;

    let cancelled = false;
    let completed = false;
    let frame;
    let fallback;

    const complete = () => {
      if (cancelled || completed) return;
      completed = true;
      rememberLoader();
      setShow(false);
    };

    if (prefersReducedMotion()) {
      frame = requestAnimationFrame(complete);

      return () => {
        cancelled = true;
        cancelAnimationFrame(frame);
      };
    }

    const handleTransitionEnd = (event) => {
      if (event.target === overlay && event.propertyName === "opacity") {
        complete();
      }
    };

    overlay.addEventListener("transitionend", handleTransitionEnd);
    fallback = window.setTimeout(complete, FADE_FALLBACK);

    return () => {
      cancelled = true;
      overlay.removeEventListener("transitionend", handleTransitionEnd);
      clearTimeout(fallback);
    };
  }, [hiding, show]);

  if (!show) return null;

  return (
    <div
      className={`holmes-loader${hiding ? " is-hiding" : ""}`}
      ref={overlayRef}
      role="status"
      aria-label="Loading"
    >
      <div className="circ">
        <div className="load">Loading . . . </div>
        <div className="hands"></div>
        <div className="body"></div>
        <div className="head">
          <div className="eye"></div>
        </div>
      </div>
      <p className="holmes-loader__tag">Research deeper. Find the truth.</p>
    </div>
  );
}
