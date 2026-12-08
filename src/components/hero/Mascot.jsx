import { useEffect, useRef } from "react";
import mascotImage from "../../assets/mascot/holmes.png";

/*
 * Eye positions are percentages of the mascot box. They are deliberately kept
 * in one place so they can be nudged without touching the component.
 */
const EYE_CONFIG = {
  left: { left: "29.6%", top: "27.4%", width: "10.2%", height: "8%" },
  right: { left: "51.7%", top: "25.3%", width: "10.6%", height: "8.3%" },
};

const BLINK_MS = 150;
const BLINK_MIN_DELAY = 2500;
const BLINK_MAX_DELAY = 6000;
const DOUBLE_BLINK_CHANCE = 0.25;
const DOUBLE_BLINK_GAP = 220;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Mascot() {
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let cancelled = false;
    const timers = new Set();

    const later = (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (!cancelled) fn();
      }, ms);
      timers.add(id);
    };

    const lids = () => [leftLidRef.current, rightLidRef.current].filter(Boolean);
    const openEyes = () => {
      lids().forEach((lid) => lid.classList.remove("is-blinking"));
    };
    const blinkOnce = () => {
      lids().forEach((lid) => lid.classList.add("is-blinking"));
      later(openEyes, BLINK_MS);
    };

    const scheduleBlink = () => {
      const delay =
        BLINK_MIN_DELAY + Math.random() * (BLINK_MAX_DELAY - BLINK_MIN_DELAY);

      later(() => {
        blinkOnce();
        if (Math.random() < DOUBLE_BLINK_CHANCE) {
          later(blinkOnce, BLINK_MS + DOUBLE_BLINK_GAP);
        }
        scheduleBlink();
      }, delay);
    };

    scheduleBlink();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  return (
    <>
      <div className="mascot mascot--back">
        <img
          className="mascot__img"
          src={mascotImage}
          alt="Holmes, a black platypus detective in a deerstalker cap, standing at the input bar"
          width="864"
          height="1152"
        />
        <span
          className="mascot__lid"
          style={EYE_CONFIG.left}
          ref={leftLidRef}
          aria-hidden="true"
        />
        <span
          className="mascot__lid"
          style={EYE_CONFIG.right}
          ref={rightLidRef}
          aria-hidden="true"
        />
      </div>

      <div className="mascot mascot--front" aria-hidden="true">
        <img
          className="mascot__img mascot__paw mascot__paw--left"
          src={mascotImage}
          alt=""
        />
        <img
          className="mascot__img mascot__paw mascot__paw--right"
          src={mascotImage}
          alt=""
        />
      </div>
    </>
  );
}
