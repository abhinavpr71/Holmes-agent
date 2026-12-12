import { useRef, useState } from "react";

export default function QuestionEmptyState({ sampleQuestion, onSubmit }) {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(value.trim() || sampleQuestion);
  };

  const useSample = () => {
    setValue(sampleQuestion);
    onSubmit(sampleQuestion);
  };

  return (
    <div className="iw-empty">
      <div className="iw-empty__card">
        <span className="iw-empty__mark" aria-hidden="true">
          <svg
            width="44"
            height="44"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <circle cx="10" cy="10" r="6.6" />
            <path d="m15 15 5.2 5.2" />
          </svg>
        </span>
        <h2>A case begins with a question.</h2>
        <p>
          Ask Holmes about the Bittensor ecosystem and watch it assemble
          sources, claims, entities, conflicts and open questions into one
          investigation graph.
        </p>
        <form
          className="iw-empty__form"
          aria-label="Start an investigation"
          onSubmit={handleSubmit}
        >
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-label="Ask Holmes about the Bittensor ecosystem"
            placeholder="Ask Holmes about a Bittensor subnet…"
          />
          <button type="submit">Run investigation →</button>
        </form>
        <button type="button" className="iw-link" onClick={useSample}>
          Try the sample question
        </button>
        <p className="iw-empty__note">
          Sample data. No live search is performed yet.
        </p>
      </div>
    </div>
  );
}
