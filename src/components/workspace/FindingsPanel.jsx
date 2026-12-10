const ACTIVITY_ICONS = {
  question: (
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M6.2 6.1a1.9 1.9 0 0 1 3.7.6c0 1.3-1.9 1.5-1.9 2.6" />
      <path d="M8 11.8v.2" />
    </>
  ),
  source: (
    <>
      <path d="M4 2.5h5l3 3v8H4z" />
      <path d="M9 2.5v3h3M6 8.5h4M6 10.8h4" />
    </>
  ),
  cross: (
    <>
      <path d="M3 5.5h4.5a3 3 0 0 1 3 3v2" />
      <path d="M5.5 3 3 5.5 5.5 8M13 8.5 10.5 11 13 13.5" />
    </>
  ),
  graph: (
    <>
      <circle cx="4" cy="12" r="2" />
      <circle cx="12" cy="4" r="2" />
      <circle cx="13" cy="12" r="2" />
      <path d="m5.5 10.5 5-5M6 12h5" />
    </>
  ),
};

function Chevron() {
  return (
    <span className="ws-panel__chev" aria-hidden="true">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <path d="m4 6 4 4 4-4" />
      </svg>
    </span>
  );
}

function ActivityIcon({ name }) {
  return (
    <span className="ws-activity__icon" aria-hidden="true">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        {ACTIVITY_ICONS[name]}
      </svg>
    </span>
  );
}

function revealClass(visible) {
  return `ws-reveal${visible ? " is-visible" : ""}`;
}

export default function FindingsPanel({ data, shown }) {
  const { agent, findings, activity, sources } = data;

  return (
    <div className="ws-right">
      <div className="ws-agent">
        <span className="ws-agent__avatar" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            <circle cx="10" cy="10" r="6.5" />
            <path d="m15 15 6 6" strokeWidth="2.2" />
          </svg>
        </span>

        <span className="ws-agent__copy">
          <span className="ws-agent__name">{agent.name}</span>
          <span className="ws-agent__role">{agent.role}</span>
        </span>

        <span className="ws-agent__pencil" aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            <path d="m3 13 0.7-3L11 2.7a1.4 1.4 0 0 1 2 2L5.8 12z" />
            <path d="M10 3.7 12.3 6" />
          </svg>
        </span>
      </div>

      <section className="ws-panel" aria-labelledby="ws-findings-title">
        <div className="ws-panel__head">
          <h3 className="ws-panel__title" id="ws-findings-title">
            {findings.title}
          </h3>
          <Chevron />
        </div>

        <ul className="ws-findings">
          {findings.items.map((item, index) => (
            <li
              className={`ws-finding ${revealClass(index < shown.findings)}`}
              key={item.text}
            >
              <span className={`ws-badge ws-badge--${item.variant}`}>
                {item.badge}
              </span>
              <span className="ws-finding__text">{item.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="ws-panel" aria-labelledby="ws-activity-title">
        <div className="ws-panel__head">
          <h3 className="ws-panel__title" id="ws-activity-title">
            {activity.title}
          </h3>
          <Chevron />
        </div>

        <ul className="ws-activity">
          {activity.items.map((item, index) => (
            <li
              className={`ws-activity__row ${revealClass(index < shown.activity)}`}
              key={item.label}
            >
              <ActivityIcon name={item.icon} />
              <span className="ws-activity__label">{item.label}</span>
              <span className="ws-activity__time">{item.time}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="ws-panel" aria-labelledby="ws-sources-title">
        <div className="ws-panel__head">
          <h3 className="ws-panel__title" id="ws-sources-title">
            {sources.title}
          </h3>
          <Chevron />
        </div>

        <ul className="ws-sources">
          {sources.items.map((item) => (
            <li
              key={item.name}
              className={`ws-source${item.active ? " is-active" : ""}`}
            >
              <span className="ws-source__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  focusable="false"
                >
                  <path d="M4 1.8h5l3 3v9.4H4z" />
                  <path d="M9 1.8v3h3M6 8h4M6 10.5h4" />
                </svg>
              </span>
              <span className="ws-source__name">{item.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
