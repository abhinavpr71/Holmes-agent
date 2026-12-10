export default function InvestigationList({ data }) {
  const {
    brand,
    investigationsLabel,
    filters,
    investigations,
    graveyardLabel,
    graveyard,
  } = data;

  return (
    <div className="ws-left">
      <div className="ws-left__brand">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="10" cy="10" r="6.5" />
          <path d="m15 15 6 6" strokeWidth="2.4" />
        </svg>
        <span>{brand}</span>
      </div>

      <div className="ws-left__body">
        <div className="ws-list__head">
          <h3 className="ws-label">{investigationsLabel}</h3>
          <span className="ws-list__plus" aria-hidden="true">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M8 3v10M3 8h10" />
            </svg>
          </span>
        </div>

        <div className="ws-filters">
          {filters.map((filter) => (
            <span
              key={filter.label}
              className={`ws-filter${filter.active ? " is-active" : ""}`}
            >
              {filter.label}
            </span>
          ))}
        </div>

        <ul className="ws-investigations">
          {investigations.map((item) => (
            <li
              key={item.title}
              className={`ws-investigation${item.active ? " is-active" : ""}`}
            >
              <span className="ws-investigation__title">{item.title}</span>
              <span className="ws-investigation__subtitle">{item.subtitle}</span>
              <span
                className={`ws-status ws-status--${item.status.toLowerCase()}`}
              >
                {item.status}
              </span>
            </li>
          ))}
        </ul>

        <div className="ws-graveyard">
          <h3 className="ws-label">{graveyardLabel}</h3>
          <div className="ws-graveyard__item">
            <span className="ws-graveyard__copy">
              <span className="ws-graveyard__title">{graveyard.title}</span>
              <span className="ws-graveyard__subtitle">{graveyard.subtitle}</span>
            </span>
            <span className="ws-tag">{graveyard.tag}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
