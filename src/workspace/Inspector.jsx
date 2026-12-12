import StatusBadge from "./StatusBadge.jsx";

const NOTE = "Sample content. Nothing here has been verified live.";

const NODE_TITLES = {
  question: "Case objective",
  source: "Source details",
  claim: "Evidence / claim",
  entity: "Entity details",
  gap: "Open question",
};

const EDGE_TITLES = {
  discovered: "Discovered source",
  supports: "Supporting evidence",
  relates: "Relationship",
  contradicts: "Conflict",
  raises: "Raised question",
};

function shortId(id) {
  return id.replace(/-/g, " ").toUpperCase();
}

function EvidenceCard({ item }) {
  return (
    <li className="iw-evidence-card">
      <div className="iw-evidence-card__top">
        <span className="iw-eyebrow">SOURCE</span>
        <span className="iw-evidence-card__domain">{item.domain}</span>
      </div>
      <p className="iw-evidence-card__title">{item.title}</p>
      <p className="iw-evidence-card__excerpt">{item.excerpt}</p>
      <a
        className="iw-source-link"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open source
      </a>
    </li>
  );
}

function EvidenceCards({ items }) {
  if (items.length === 0) return null;
  return (
    <ul className="iw-evidence-cards">
      {items.map((item) => (
        <EvidenceCard key={item.id} item={item} />
      ))}
    </ul>
  );
}

function ClaimLine({ claim }) {
  return (
    <li className="iw-related-row">
      <span>{claim.text}</span>
      <StatusBadge verified={claim.verified} />
    </li>
  );
}

export default function Inspector({ investigation, selection, nodes, edges }) {
  const evidenceById = new Map(
    investigation.evidence.map((item) => [item.id, item]),
  );
  const entityById = new Map(
    investigation.entities.map((item) => [item.id, item]),
  );
  const nodeById = new Map(nodes.map((node) => [node.id, node]));

  let title = "Investigation details";
  let content = null;

  if (selection?.kind === "node") {
    const node = nodeById.get(selection.id);
    const kind = node?.data?.kind;

    if (kind && NODE_TITLES[kind]) {
      title = NODE_TITLES[kind];
    }

    if (kind === "question") {
      const verified = investigation.claims.filter(
        (claim) => claim.verified,
      ).length;
      const unverified = investigation.claims.length - verified;

      content = (
        <>
          <span className="iw-eyebrow">CASE QUESTION · {shortId(investigation.id)}</span>
          <h3>{investigation.question}</h3>
          <p>{investigation.summary.text}</p>
          <div className="iw-meta">
            <span className="iw-pill">
              {verified} verified {verified === 1 ? "claim" : "claims"}
            </span>
            <span className="iw-pill">
              {unverified} unverified {unverified === 1 ? "claim" : "claims"}
            </span>
            <span className="iw-pill">
              {investigation.gaps.length} open questions
            </span>
          </div>
          <div className="iw-divider" />
          <p className="iw-label">EVIDENCE BASE</p>
          <p>
            {investigation.evidence.length} sample sources support{" "}
            {verified} of {investigation.claims.length} claims. Every source,
            relationship and gap in this case is open to inspection.
          </p>
        </>
      );
    }

    if (kind === "source") {
      const item = evidenceById.get(selection.id);
      if (item) {
        const citedBy = investigation.claims.filter((claim) =>
          item.claimIds.includes(claim.id),
        );
        content = (
          <>
            <span className="iw-eyebrow">SOURCE · {shortId(item.id)}</span>
            <h3>{item.title}</h3>
            <p>{item.excerpt}</p>
            <div className="iw-meta">
              <span className="iw-pill">{item.domain}</span>
              <span className="iw-pill">
                Cited by {citedBy.length}{" "}
                {citedBy.length === 1 ? "claim" : "claims"}
              </span>
            </div>
            <div className="iw-divider" />
            <p className="iw-label">SOURCE URL</p>
            <a
              className="iw-source-link"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open source
            </a>
            <div className="iw-divider" />
            <p className="iw-label">CITED BY</p>
            <ul className="iw-related-list">
              {citedBy.map((claim) => (
                <ClaimLine key={claim.id} claim={claim} />
              ))}
            </ul>
          </>
        );
      }
    }

    if (kind === "claim") {
      const claim = investigation.claims.find(
        (item) => item.id === selection.id,
      );
      if (claim) {
        const evidence = claim.evidenceIds
          .map((id) => evidenceById.get(id))
          .filter(Boolean);
        content = (
          <>
            <span className="iw-eyebrow">CLAIM · {shortId(claim.id)}</span>
            <h3>{claim.text}</h3>
            <p>{claim.note}</p>
            <div className="iw-meta">
              <StatusBadge verified={claim.verified} />
              <span className="iw-pill">
                {evidence.length} {evidence.length === 1 ? "source" : "sources"}
              </span>
            </div>
            {claim.verified ? (
              <>
                <div className="iw-divider" />
                <p className="iw-label">EVIDENCE</p>
                <EvidenceCards items={evidence} />
              </>
            ) : (
              <>
                <div className="iw-divider" />
                <p className="iw-callout">
                  No evidence found for this claim. Treat it as unconfirmed.
                </p>
              </>
            )}
          </>
        );
      }
    }

    if (kind === "entity") {
      const entity = entityById.get(selection.id);
      if (entity) {
        const related = investigation.relationships.filter(
          (relationship) =>
            relationship.from === entity.id ||
            relationship.to === entity.id,
        );
        content = (
          <>
            <span className="iw-eyebrow">
              ENTITY · {entity.label} · {shortId(entity.id)}
            </span>
            <h3>{entity.name}</h3>
            <p>{entity.note}</p>
            <div className="iw-divider" />
            <p className="iw-label">RELATIONSHIPS</p>
            {related.length === 0 ? (
              <p>No relationships recorded for this entity.</p>
            ) : (
              <ul className="iw-related-list">
                {related.map((relationship) => (
                  <li className="iw-related-row" key={relationship.id}>
                    <span>
                      {entityById.get(relationship.from)?.name} →{" "}
                      {entityById.get(relationship.to)?.name}
                      <span className="iw-related-row__note">
                        {relationship.label}
                      </span>
                    </span>
                    <StatusBadge verified={relationship.verified} />
                  </li>
                ))}
              </ul>
            )}
          </>
        );
      }
    }

    if (kind === "gap") {
      const gap = investigation.gaps.find((item) => item.id === selection.id);
      if (gap) {
        const raisedBy = nodeById.get(gap.raisedBy)?.data?.title;
        content = (
          <>
            <span className="iw-eyebrow">
              OPEN QUESTION · {shortId(gap.id)}
            </span>
            <h3>{gap.question}</h3>
            <p>{gap.detail}</p>
            <div className="iw-meta">
              <span className="iw-pill">Unresolved</span>
            </div>
            {raisedBy ? (
              <>
                <div className="iw-divider" />
                <p className="iw-label">RAISED BY</p>
                <p>{raisedBy}</p>
              </>
            ) : null}
          </>
        );
      }
    }
  }

  if (selection?.kind === "edge") {
    const edge = edges.find((item) => item.id === selection.id);
    if (edge) {
      const from = nodeById.get(edge.source)?.data?.title ?? edge.source;
      const to = nodeById.get(edge.target)?.data?.title ?? edge.target;
      const kind = edge.data.kind;
      const description =
        edge.data.description ??
        (kind === "discovered"
          ? "This source was discovered while investigating the case question."
          : kind === "supports"
            ? "This source contributes evidence to the claim."
            : kind === "raises"
              ? "This unresolved question was raised during the investigation."
              : kind === "relates"
                ? `Relationship: ${edge.data.label.replace(
                    " · unverified",
                    "",
                  )}.`
                : "A disagreement between two claims in this case.");

      const evidence = (edge.data.evidenceIds ?? [])
        .map((id) => evidenceById.get(id))
        .filter(Boolean);

      title = EDGE_TITLES[kind] ?? "Relationship";

      content = (
        <>
          <span className="iw-eyebrow">
            EDGE · {shortId(edge.id)}
          </span>
          <h3>{from} → {to}</h3>
          <p className="iw-direction">{from} → {to}</p>
          <p>{description}</p>
          <div className="iw-meta">
            {kind === "relates" ? (
              <StatusBadge verified={edge.data.verified} />
            ) : null}
            {kind === "contradicts" ? (
              <span className="iw-pill">CONFLICT</span>
            ) : null}
            <span className="iw-pill">{kind.toUpperCase()}</span>
          </div>
          {evidence.length > 0 ? (
            <>
              <div className="iw-divider" />
              <p className="iw-label">EVIDENCE</p>
              <EvidenceCards items={evidence} />
            </>
          ) : null}
        </>
      );
    }
  }

  return (
    <aside className="iw-inspector" aria-label="Selected item">
      <div className="iw-inspector__top">
        <span className="iw-eyebrow">SELECTED ITEM</span>
        <h2>{title}</h2>
      </div>
      <div className="iw-inspector__body">
        {content ?? (
          <div className="iw-inspector__empty">
            Select a node on the graph to inspect its source, evidence, or
            relationship.
          </div>
        )}
        <p className="iw-inspector__note">{NOTE}</p>
      </div>
    </aside>
  );
}
