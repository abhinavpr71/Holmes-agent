export default function SourcesPanel({
  sourcesLabel,
  sources,
  evidenceLabel,
  evidence,
}) {
  return (
    <div className="workspace-sources">
      <div>
        <div className="workspace-sources__heading">{sourcesLabel}</div>

        <div>
          {sources.map((source) => (
            <div className="workspace-source" key={source.title}>
              <span className="workspace-source__mark" aria-hidden="true">
                {source.marker}
              </span>
              <div className="workspace-source__text">
                <div className="workspace-source__title">{source.title}</div>
                <div className="workspace-source__domain">{source.domain}</div>
              </div>
              <span className="workspace-source__count">{source.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="workspace-sources__heading">{evidenceLabel}</div>

        <div>
          {evidence.map((item) => (
            <div className="workspace-evidence" key={item.badge}>
              <span
                className={`workspace-badge${
                  item.variant === "muted" ? " workspace-badge--muted" : ""
                }`}
              >
                {item.badge}
              </span>{" "}
              {item.text}
              {item.refs.length > 0 && (
                <div className="workspace-evidence__refs">
                  {item.refs.join(" ")}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
