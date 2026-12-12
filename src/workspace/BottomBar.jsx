export default function BottomBar({
  stepIndex,
  total,
  label,
  status,
  canFit,
  onReset,
  onFit,
}) {
  const count = status === "ready" ? 0 : Math.min(stepIndex + 1, total);

  return (
    <footer className="iw-bottom">
      <div className="iw-progress">
        <span className="iw-progress__count">
          <b>{count}</b> / {total} steps
        </span>
        <span className="iw-steps" aria-hidden="true">
          {Array.from({ length: total }, (_, index) => (
            <span
              key={index}
              className={index < count ? "is-done" : undefined}
            />
          ))}
        </span>
        <span className="iw-progress__label">{label}</span>
      </div>
      <div className="iw-actions">
        <button type="button" className="iw-ghost" onClick={onReset}>
          Reset
        </button>
        <button
          type="button"
          className="iw-ghost"
          onClick={onFit}
          disabled={!canFit}
        >
          Fit graph
        </button>
      </div>
    </footer>
  );
}
