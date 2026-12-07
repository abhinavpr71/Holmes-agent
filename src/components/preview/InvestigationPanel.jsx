export default function InvestigationPanel({
  title,
  prompt,
  activityLabel,
  steps,
}) {
  return (
    <div className="workspace-main">
      <div className="workspace-main__title">{title}</div>

      <div className="workspace-prompt">
        <div className="workspace-prompt__label">{prompt.label}</div>
        <div className="workspace-prompt__question">{prompt.question}</div>
        <div className="workspace-prompt__row">
          <span className="workspace-prompt__meta">{prompt.meta}</span>
          <span className="workspace-prompt__submit" aria-hidden="true">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
            >
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
            </svg>
          </span>
        </div>
      </div>

      <div className="workspace-activity">
        <div className="workspace-activity__label">{activityLabel}</div>

        <div className="workspace-steps">
          {steps.map((step) => (
            <div
              className={`workspace-step workspace-step--${step.status}`}
              key={step.title}
            >
              <span className="workspace-step__dot" aria-hidden="true">
                {step.status === "done" && (
                  <svg
                    viewBox="0 0 10 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    focusable="false"
                  >
                    <path d="M1 4.2 3.8 7 9 1" />
                  </svg>
                )}
                {step.status === "running" && (
                  <span className="workspace-step__core" />
                )}
              </span>

              <div className="workspace-step__body">
                <div className="workspace-step__title">{step.title}</div>
                {step.detail && (
                  <div className="workspace-step__detail">{step.detail}</div>
                )}
              </div>

              <span className="workspace-step__time mono">{step.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
