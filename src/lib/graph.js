import { radialLayout } from "./layout.js";

export const QUESTION_NODE_ID = "question";

export const REVEAL_STEP = {
  question: 0,
  sources: 1,
  claims: 2,
  entities: 3,
  conflict: 4,
  gaps: 5,
};

const DIMENSIONS = {
  question: { width: 236, height: 120 },
  source: { width: 204, height: 100 },
  claim: { width: 216, height: 112 },
  entity: { width: 196, height: 96 },
  gap: { width: 204, height: 104 },
};

function formatCaseLabel(id) {
  return id.replace(/[^a-z0-9]+/gi, " ").trim().toUpperCase();
}

function makeEdge({
  id,
  source,
  target,
  kind,
  label,
  verified,
  revealStep,
  description,
  evidenceIds,
}) {
  return {
    id,
    source,
    target,
    type: "workspace",
    data: {
      kind,
      label,
      verified,
      description,
      evidenceIds: evidenceIds ?? [],
      revealStep,
    },
  };
}

/**
 * Turn the investigation contract into React Flow nodes and edges.
 *
 * Every element carries `data.revealStep`, which lets the page reveal the
 * graph progressively without recomputing the layout for each step.
 */
export function buildGraph(investigation) {
  const caseLabel = formatCaseLabel(investigation.id);
  const knownNodeIds = new Set([
    QUESTION_NODE_ID,
    ...investigation.evidence.map((item) => item.id),
    ...investigation.claims.map((claim) => claim.id),
    ...investigation.entities.map((entity) => entity.id),
    ...investigation.gaps.map((gap) => gap.id),
  ]);

  const nodes = [
    {
      id: QUESTION_NODE_ID,
      type: "question",
      position: { x: 0, y: 0 },
      data: {
        kind: "question",
        label: "CASE QUESTION",
        title: investigation.question,
        meta: caseLabel,
        revealStep: REVEAL_STEP.question,
      },
    },
  ];

  investigation.evidence.forEach((item) => {
    nodes.push({
      id: item.id,
      type: "source",
      position: { x: 0, y: 0 },
      data: {
        kind: "source",
        label: "SOURCE",
        title: item.title,
        meta: item.domain,
        revealStep: REVEAL_STEP.sources,
      },
    });
  });

  investigation.claims.forEach((claim) => {
    nodes.push({
      id: claim.id,
      type: "claim",
      position: { x: 0, y: 0 },
      data: {
        kind: "claim",
        label: "CLAIM",
        title: claim.text,
        verified: claim.verified,
        evidenceCount: claim.evidenceIds.length,
        revealStep: REVEAL_STEP.claims,
      },
    });
  });

  investigation.entities.forEach((entity) => {
    nodes.push({
      id: entity.id,
      type: "entity",
      position: { x: 0, y: 0 },
      data: {
        kind: "entity",
        label: entity.label,
        title: entity.name,
        meta: entity.note,
        revealStep: REVEAL_STEP.entities,
      },
    });
  });

  investigation.gaps.forEach((gap) => {
    nodes.push({
      id: gap.id,
      type: "gap",
      position: { x: 0, y: 0 },
      data: {
        kind: "gap",
        label: "OPEN QUESTION",
        title: gap.question,
        meta: "Unresolved",
        revealStep: REVEAL_STEP.gaps,
      },
    });
  });

  const edges = [];

  investigation.evidence.forEach((item) => {
    edges.push(
      makeEdge({
        id: `discovered-${item.id}`,
        source: QUESTION_NODE_ID,
        target: item.id,
        kind: "discovered",
        label: "discovered",
        revealStep: REVEAL_STEP.sources,
      }),
    );
  });

  investigation.evidence.forEach((item) => {
    item.claimIds.forEach((claimId) => {
      if (!investigation.claims.some((claim) => claim.id === claimId)) return;
      edges.push(
        makeEdge({
          id: `supports-${item.id}-${claimId}`,
          source: item.id,
          target: claimId,
          kind: "supports",
          label: "supports",
          revealStep: REVEAL_STEP.claims,
        }),
      );
    });
  });

  investigation.relationships.forEach((relationship) => {
    edges.push(
      makeEdge({
        id: relationship.id,
        source: relationship.from,
        target: relationship.to,
        kind: "relates",
        label: relationship.verified
          ? relationship.label
          : `${relationship.label} · unverified`,
        verified: relationship.verified,
        evidenceIds: relationship.evidenceIds,
        revealStep: REVEAL_STEP.entities,
      }),
    );
  });

  investigation.conflicts.forEach((conflict) => {
    const [from, to] = conflict.claimIds;
    if (!from || !to) return;
    edges.push(
      makeEdge({
        id: conflict.id,
        source: from,
        target: to,
        kind: "contradicts",
        label: "conflicts",
        description: conflict.description,
        evidenceIds: conflict.evidenceIds,
        revealStep: REVEAL_STEP.conflict,
      }),
    );
  });

  investigation.gaps.forEach((gap) => {
    const source =
      gap.raisedBy && knownNodeIds.has(gap.raisedBy)
        ? gap.raisedBy
        : QUESTION_NODE_ID;
    edges.push(
      makeEdge({
        id: `raises-${gap.id}`,
        source,
        target: gap.id,
        kind: "raises",
        label: "raises",
        revealStep: REVEAL_STEP.gaps,
      }),
    );
  });

  const layoutItems = (items, kind) =>
    items.map((item) => ({
      id: item.id,
      width: DIMENSIONS[kind].width,
      height: DIMENSIONS[kind].height,
    }));

  const positions = radialLayout([
    {
      items: layoutItems([{ id: QUESTION_NODE_ID }], "question"),
      baseRadius: 0,
      perItem: 0,
    },
    {
      items: layoutItems(investigation.evidence, "source"),
      baseRadius: 280,
      perItem: 14,
      minGap: 56,
    },
    {
      items: [
        ...layoutItems(
          investigation.claims.map((claim) => ({ id: claim.id })),
          "claim",
        ),
        ...layoutItems(
          investigation.entities.map((entity) => ({ id: entity.id })),
          "entity",
        ),
      ],
      baseRadius: 500,
      perItem: 12,
      minGap: 48,
    },
    {
      items: layoutItems(investigation.gaps, "gap"),
      baseRadius: 700,
      perItem: 10,
      minGap: 64,
    },
  ]);

  nodes.forEach((node) => {
    node.position = positions[node.id] ?? { x: 0, y: 0 };
  });

  return { nodes, edges };
}
