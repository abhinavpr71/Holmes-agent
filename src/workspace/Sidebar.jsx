import { Link } from "react-router-dom";

function NavIcon({ name }) {
  const common = {
    width: 14,
    height: 14,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "investigations") {
    return (
      <svg {...common}>
        <rect x="2" y="2" width="5" height="5" rx="1" />
        <rect x="9" y="2" width="5" height="5" rx="1" />
        <rect x="2" y="9" width="5" height="5" rx="1" />
        <rect x="9" y="9" width="5" height="5" rx="1" />
      </svg>
    );
  }

  if (name === "reports") {
    return (
      <svg {...common}>
        <path d="M4 1.8h5l3 3v9.4H4z" />
        <path d="M9 1.8v3h3M6 8h4M6 10.6h4" />
      </svg>
    );
  }

  if (name === "sources") {
    return (
      <svg {...common}>
        <circle cx="7" cy="7" r="4.2" />
        <path d="m10.2 10.2 3.2 3.2" />
      </svg>
    );
  }

  if (name === "settings") {
    return (
      <svg {...common}>
        <circle cx="8" cy="8" r="2.2" />
        <path d="M8 1.6v1.8M8 12.6v1.8M1.6 8h1.8M12.6 8h1.8M3.5 3.5l1.3 1.3M11.2 11.2l1.3 1.3M12.5 3.5l-1.3 1.3M4.8 11.2l-1.3 1.3" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M2 4.5h12M3.5 4.5v8.8h9V4.5M5.8 4.5V3h4.4v1.5M6.4 7.2v3.8M9.6 7.2v3.8" />
    </svg>
  );
}

function BrandMark() {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="6.6" />
      <path d="m15 15 5.2 5.2" />
    </svg>
  );
}

export default function Sidebar({ question, status, onNewInvestigation }) {
  const reply =
    status === "complete"
      ? "The sample graph is assembled. Select any node or edge to inspect its evidence."
      : status === "in_progress"
        ? "I’ll look for official sources, extract relevant details, and connect the findings as I go."
        : "Ask a case question to begin. Every finding will stay linked to its source.";

  return (
    <aside className="iw-sidebar">
      <Link className="iw-brand" to="/" aria-label="Holmes home">
        <BrandMark />
        <span>Holmes</span>
      </Link>

      <button
        type="button"
        className="iw-new"
        onClick={onNewInvestigation}
      >
        <span aria-hidden="true">+</span>
        New investigation
      </button>

      <nav className="iw-nav" aria-label="Workspace">
        <Link className="iw-nav__item iw-nav__item--active" to="/app" aria-current="page">
          <NavIcon name="investigations" />
          Investigations
        </Link>
        <span className="iw-nav__item iw-nav__item--muted">
          <NavIcon name="reports" />
          Reports
        </span>
        <span className="iw-nav__item iw-nav__item--muted">
          <NavIcon name="sources" />
          Sources
        </span>
        <span className="iw-nav__item iw-nav__item--muted">
          <NavIcon name="settings" />
          Settings
        </span>
        <span className="iw-nav__item iw-nav__item--muted">
          <NavIcon name="graveyard" />
          Graveyard
          <span className="iw-soon">SOON</span>
        </span>
      </nav>

      <div className="iw-current">
        <span className="iw-current__label">CURRENT CASE</span>
        <strong>{question}</strong>
        <span className="iw-current__status">
          <span className="iw-dot" aria-hidden="true" />
          Sample investigation
        </span>
      </div>

      <div className="iw-chat">
        <span className="iw-chat__label">HOLMES / CHAT</span>
        <p>{question}</p>
        <p className="iw-chat__reply">{reply}</p>
      </div>
    </aside>
  );
}
