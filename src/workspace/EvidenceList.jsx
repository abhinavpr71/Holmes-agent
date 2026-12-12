import StatusBadge from "./StatusBadge.jsx";

function evidenceLabel(count) {
  return `${count} ${count === 1 ? "source" : "sources"}`;
}

export default function EvidenceList({ investigation, selection, onSelect }) {
  const isSelected = (id) =>
    selection?.kind === "node" && selection.id === id;

  const select = (id) => onSelect({ kind: "node", id });

  return (
    <div className="iw-evidence-view">
      <div className="iw-evidence-scroll">
        <section className="iw-evidence-group" aria-labelledby="iw-group-claims">
          <div className="iw-evidence-group__head">
            <h3 id="iw-group-claims">Claims</h3>
            <span className="iw-evidence-group__count">
              {investigation.claims.length} total
            </span>
          </div>
          <ul>
            {investigation.claims.map((claim) => (
              <li key={claim.id}>
                <button
                  type="button"
                  className={`iw-evidence-row${
                    isSelected(claim.id) ? " is-selected" : ""
                  }`}
                  onClick={() => select(claim.id)}
                  aria-pressed={isSelected(claim.id)}
                >
                  <span className="iw-evidence-row__body">
                    <span className="iw-evidence-row__title">{claim.text}</span>
                    <span className="iw-evidence-row__meta">
                      {evidenceLabel(claim.evidenceIds.length)}
                    </span>
                  </span>
                  <span className="iw-evidence-row__side">
                    <StatusBadge verified={claim.verified} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="iw-evidence-group" aria-labelledby="iw-group-sources">
          <div className="iw-evidence-group__head">
            <h3 id="iw-group-sources">Sources</h3>
            <span className="iw-evidence-group__count">
              {investigation.evidence.length} total
            </span>
          </div>
          <ul>
            {investigation.evidence.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`iw-evidence-row${
                    isSelected(item.id) ? " is-selected" : ""
                  }`}
                  onClick={() => select(item.id)}
                  aria-pressed={isSelected(item.id)}
                >
                  <span className="iw-evidence-row__body">
                    <span className="iw-evidence-row__title">{item.title}</span>
                    <span className="iw-evidence-row__meta">{item.domain}</span>
                  </span>
                  <span className="iw-evidence-row__side">
                    <span className="iw-pill">SOURCE</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="iw-evidence-group" aria-labelledby="iw-group-gaps">
          <div className="iw-evidence-group__head">
            <h3 id="iw-group-gaps">Gaps</h3>
            <span className="iw-evidence-group__count">
              {investigation.gaps.length} open
            </span>
          </div>
          <ul>
            {investigation.gaps.map((gap) => (
              <li key={gap.id}>
                <button
                  type="button"
                  className={`iw-evidence-row${
                    isSelected(gap.id) ? " is-selected" : ""
                  }`}
                  onClick={() => select(gap.id)}
                  aria-pressed={isSelected(gap.id)}
                >
                  <span className="iw-evidence-row__body">
                    <span className="iw-evidence-row__title">{gap.question}</span>
                    <span className="iw-evidence-row__meta">UNRESOLVED</span>
                  </span>
                  <span className="iw-evidence-row__side">
                    <span className="iw-pill">OPEN</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
