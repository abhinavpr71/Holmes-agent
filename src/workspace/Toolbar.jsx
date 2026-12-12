const HINTS = {
  graph: "Watch the case develop as clues are discovered.",
  evidence: "Every source, claim and open question in this case, in one list.",
};

export default function Toolbar({ tab, onTabChange }) {
  return (
    <div className="iw-toolbar">
      <div className="iw-tabs" role="tablist" aria-label="Workspace view">
        <button
          type="button"
          id="iw-tab-graph"
          role="tab"
          aria-selected={tab === "graph"}
          aria-controls="iw-view-panel"
          className={`iw-tab${tab === "graph" ? " iw-tab--active" : ""}`}
          onClick={() => onTabChange("graph")}
        >
          Investigation graph
        </button>
        <button
          type="button"
          id="iw-tab-evidence"
          role="tab"
          aria-selected={tab === "evidence"}
          aria-controls="iw-view-panel"
          className={`iw-tab${tab === "evidence" ? " iw-tab--active" : ""}`}
          onClick={() => onTabChange("evidence")}
        >
          Evidence list
        </button>
      </div>
      <p className="iw-hint">{HINTS[tab]}</p>
    </div>
  );
}
