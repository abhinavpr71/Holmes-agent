import { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar.jsx";
import Mascot from "./hero/Mascot.jsx";
import TypewriterHeadline from "./hero/TypewriterHeadline.jsx";
import InvestigationChat from "./hero/InvestigationChat.jsx";
import { investigate } from "../lib/investigate.js";
import "../styles/hero.css";

const HEADLINE = "Investigate Bittensor.";
const SUBLINE =
  "Ask about any subnet, project or team. Every claim traced to its source.";
const NOTE =
  "Design mockup. The investigation shown after you submit is a sample, not real results.";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Hero() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("idle");
  const [question, setQuestion] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [answer, setAnswer] = useState("");
  const [durationMs, setDurationMs] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [typingDone, setTypingDone] = useState(prefersReducedMotion);
  const [revealAll, setRevealAll] = useState(false);

  const inputRef = useRef(null);
  const startedAtRef = useRef(0);
  const runRef = useRef(0);
  const shouldFocusRef = useRef(false);

  useEffect(() => {
    if (status !== "running") return undefined;

    const id = window.setInterval(() => {
      setElapsed((performance.now() - startedAtRef.current) / 1000);
    }, 100);

    return () => window.clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (status === "idle" && shouldFocusRef.current) {
      shouldFocusRef.current = false;
      inputRef.current?.focus();
    }
  }, [status]);

  useEffect(() => {
    return () => {
      runRef.current += 1;
    };
  }, []);

  const runInvestigation = (rawQuestion) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || status === "running") return;

    const runId = runRef.current + 1;
    runRef.current = runId;
    startedAtRef.current = performance.now();

    setQuestion(trimmed);
    setStatus("running");
    setCurrentStep(1);
    setElapsed(0);
    setAnswer("");
    setDurationMs(0);
    setExpanded(false);

    investigate(trimmed, (step) => {
      if (runRef.current === runId) setCurrentStep(step);
    })
      .then((result) => {
        if (runRef.current !== runId) return;
        setAnswer(result.answer);
        setDurationMs(result.ms);
        setStatus("done");
      })
      .catch((error) => {
        if (runRef.current !== runId) return;
        console.error("[holmes] investigation failed", error);
        setStatus("error");
      });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runInvestigation(value);
  };

  const reset = () => {
    runRef.current += 1;
    setStatus("idle");
    setQuestion("");
    setValue("");
    setCurrentStep(0);
    setElapsed(0);
    setAnswer("");
    setDurationMs(0);
    setExpanded(false);
    setTypingDone(true);
    setRevealAll(true);
    shouldFocusRef.current = true;
  };

  const chatting = status !== "idle";

  return (
    <div className={`hero${chatting ? " is-chatting" : ""}`} id="hero">
      <Navbar />

      <main className="hero__main" aria-labelledby="hero-title">
        <p className="hero__note">{NOTE}</p>

        <div className="hero__intro">
          <TypewriterHeadline
            text={HEADLINE}
            revealAll={revealAll}
            onDone={() => setTypingDone(true)}
          />
          <p className={`hero__sub${typingDone ? " is-shown" : ""}`}>
            {SUBLINE}
          </p>
        </div>

        <a className="hero__scroll" href="#product">
          <span className="hero__mouse" aria-hidden="true" />
          <span>Scroll to see what Holmes does</span>
        </a>

        <Mascot />

        <InvestigationChat
          status={status}
          question={question}
          currentStep={currentStep}
          elapsed={elapsed}
          answer={answer}
          ms={durationMs}
          expanded={expanded}
          onToggle={() => setExpanded((open) => !open)}
          onReset={reset}
          onRetry={() => runInvestigation(question)}
        />

        <form
          className="ask"
          onSubmit={handleSubmit}
          aria-label="Ask Holmes about the Bittensor ecosystem"
          autoComplete="off"
        >
          <input
            className="ask__input"
            ref={inputRef}
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Ask Holmes about a Bittensor subnet…"
            aria-label="Ask Holmes about the Bittensor ecosystem"
            disabled={status === "running"}
            enterKeyHint="send"
          />
          <button
            className="ask__go"
            type="submit"
            aria-label="Start investigation"
            disabled={status === "running"}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h16M13 5l7 7-7 7" />
            </svg>
          </button>
        </form>
      </main>
    </div>
  );
}
