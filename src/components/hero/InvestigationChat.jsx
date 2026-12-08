import { useId } from "react";

const STEPS = [
  "Understanding the question",
  "Retrieving evidence",
  "Cross-referencing claims",
  "Mapping relationships",
];

export default function InvestigationChat({
  status,
  question,
  currentStep,
  elapsed,
  answer,
  ms,
  expanded,
  onToggle,
  onReset,
  onRetry,
}) {
  const stepsId = useId();
  const running = status === "running";
  const done = status === "done";
  const error = status === "error";

  return (
    <div
      className="chat"
      aria-live="polite"
      aria-busy={running || undefined}
    >
      {status !== "idle" && (
        <>
          <p className="chat__user">{question}</p>

          {!error && (
            <div className={`chat__card${done ? " is-done" : ""}`}>
              <button
                className="chat__card-toggle"
                type="button"
                aria-expanded={expanded}
                aria-controls={stepsId}
                onClick={onToggle}
              >
                <svg
                  className="chat__check"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m4 10.5 4 4 8-9" />
                </svg>
                <span className="chat__label">
                  {running ? (
                    <>
                      Investigating · step {currentStep} of 4 ·{" "}
                      <span aria-live="off">{elapsed.toFixed(1)}s</span>
                    </>
                  ) : (
                    <>
                      Done · 4 steps ·{" "}
                      <span aria-live="off">{(ms / 1000).toFixed(1)}s</span>
                    </>
                  )}
                </span>
                <svg
                  className="chat__chevron"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m5 8 5 5 5-5" />
                </svg>
              </button>

              <ul className="chat__steps" id={stepsId} hidden={!expanded}>
                {STEPS.map((step, index) => {
                  const complete = done || index < currentStep - 1;
                  return (
                    <li
                      key={step}
                      className={complete ? "is-done" : undefined}
                    >
                      <span className="chat__dot" aria-hidden="true" />
                      {step}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {done && <p className="chat__bubble">{answer}</p>}

          {error && (
            <p className="chat__bubble">
              Something went wrong. Please try again.
            </p>
          )}

          {done && (
            <div className="chat__chips">
              <button className="chat__chip" type="button" onClick={onReset}>
                New investigation
              </button>
              <button
                className="chat__chip"
                type="button"
                disabled
                title="Coming soon"
              >
                Open full investigation
              </button>
            </div>
          )}

          {error && (
            <div className="chat__chips">
              <button className="chat__chip" type="button" onClick={onRetry}>
                Try again
              </button>
              <button className="chat__chip" type="button" onClick={onReset}>
                New investigation
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
