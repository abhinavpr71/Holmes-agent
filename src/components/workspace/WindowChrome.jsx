export default function WindowChrome({
  title,
  replayText,
  replayLabel,
  label,
  onReplay,
  ref,
  children,
}) {
  return (
    <div className="ws-window" role="group" aria-label={label} ref={ref}>
      <div className="ws-chrome">
        <span className="ws-chrome__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>

        <span className="ws-chrome__title">{title}</span>

        <button
          className="ws-chrome__replay"
          type="button"
          onClick={onReplay}
          aria-label={replayLabel}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M13.2 6.2A5.4 5.4 0 1 0 13.6 9.4" />
            <path d="M13.2 2.6v3.6H9.6" />
          </svg>
          <span>{replayText}</span>
        </button>
      </div>

      <div className="ws-body">{children}</div>
    </div>
  );
}
