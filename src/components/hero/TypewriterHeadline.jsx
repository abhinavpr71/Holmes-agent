import { Fragment, useEffect, useState } from "react";

const TYPE_DELAY = 600;
const TYPE_INTERVAL = 75;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function TypewriterHeadline({ text, revealAll = false, onDone }) {
  const totalChars = Array.from(text.replace(/\s/g, "")).length;
  const [instant] = useState(prefersReducedMotion);
  const [count, setCount] = useState(() =>
    prefersReducedMotion() || revealAll ? totalChars : 0,
  );

  const done = count >= totalChars;

  useEffect(() => {
    if (revealAll) setCount(totalChars);
  }, [revealAll, totalChars]);

  useEffect(() => {
    if (instant || revealAll || count >= totalChars) return undefined;

    let intervalId;
    const startId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((current) => {
          if (current + 1 >= totalChars) {
            window.clearInterval(intervalId);
            return totalChars;
          }
          return current + 1;
        });
      }, TYPE_INTERVAL);
    }, TYPE_DELAY);

    return () => {
      window.clearTimeout(startId);
      window.clearInterval(intervalId);
    };
    // `count` is intentionally omitted: once the timer starts it owns the count.
  }, [instant, revealAll, totalChars]);

  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);

  const caretIndex = done ? totalChars - 1 : count - 1;
  const animateCaret = !instant && !revealAll;
  const words = text.split(" ");

  let charIndex = 0;

  return (
    <h1
      className={`hero__headline${instant ? " is-instant" : ""}`}
      id="hero-title"
      aria-label={text}
    >
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="tw-word" aria-hidden="true">
            {Array.from(word).map((char) => {
              const index = charIndex;
              charIndex += 1;

              const isOn = index < count;
              const isCurrent =
                animateCaret && isOn && index === caretIndex;
              const isEnd = isCurrent && done;

              return (
                <span
                  key={`${wordIndex}-${index}`}
                  className={[
                    "tw-char",
                    isOn ? "is-on" : "",
                    isCurrent ? "is-current" : "",
                    isEnd ? "is-end" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h1>
  );
}
