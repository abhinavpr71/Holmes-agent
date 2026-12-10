import MiniGraph from "./MiniGraph.jsx";

function revealClass(visible) {
  return `ws-reveal${visible ? " is-visible" : ""}`;
}

function HolmesAvatar() {
  return (
    <span className="ws-avatar" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <circle cx="10" cy="10" r="6.5" />
        <path d="m15 15 6 6" strokeWidth="2.4" />
      </svg>
    </span>
  );
}

export default function Conversation({ data, graph, shown }) {
  const {
    breadcrumbRoot,
    breadcrumbSeparator,
    breadcrumbCurrent,
    status,
    today,
    agentName,
    messages,
  } = data;

  return (
    <div className="ws-center">
      <div className="ws-center__head">
        <span className="ws-crumb">
          <span>{breadcrumbRoot}</span>
          <span className="ws-crumb__sep" aria-hidden="true">
            {breadcrumbSeparator}
          </span>
          <span className="ws-crumb__current">{breadcrumbCurrent}</span>
        </span>

        <span className="ws-done">
          <span className="ws-done__dot" aria-hidden="true" />
          {status}
        </span>
      </div>

      <div className="ws-today">
        <span>{today}</span>
      </div>

      <div className="ws-conversation">
        {messages.map((message, index) => {
          const visible = index < shown.messages;
          const className = revealClass(visible);

          if (message.type === "holmes") {
            return (
              <div
                className={`ws-message ${className}`}
                key={`${message.type}-${index}`}
              >
                <HolmesAvatar />
                <span className="ws-message__body">
                  <span className="ws-message__name">{agentName}</span>
                  <p className="ws-message__text">{message.text}</p>
                </span>
              </div>
            );
          }

          if (message.type === "evidence") {
            return (
              <div
                className={`ws-evidence ${className}`}
                key={`${message.type}-${index}`}
              >
                <span className="ws-evidence__icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    focusable="false"
                  >
                    <path d="M5 2.5h6l4 4v11H5z" />
                    <path d="M11 2.5v4h4M7.5 11h5M7.5 14h5" />
                  </svg>
                </span>
                <span className="ws-evidence__copy">
                  <span className="ws-evidence__title">{message.title}</span>
                  <span className="ws-evidence__sub">{message.subtitle}</span>
                </span>
              </div>
            );
          }

          if (message.type === "user") {
            return (
              <div
                className={`ws-user ${className}`}
                key={`${message.type}-${index}`}
              >
                <p>{message.text}</p>
              </div>
            );
          }

          return (
            <div
              className={`ws-graph-card ${className}`}
              key={`${message.type}-${index}`}
            >
              <MiniGraph graph={graph} nodes={shown.nodes} lines={shown.lines} />
              <span className="ws-graph-caption">{message.caption}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
