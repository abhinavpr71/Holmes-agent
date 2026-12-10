export default function MiniGraph({ graph, nodes, lines }) {
  const byId = Object.fromEntries(
    graph.nodes.map((node) => [node.id, node]),
  );

  return (
    <svg
      className="ws-graph-svg"
      viewBox="0 0 340 220"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      {graph.edges.map((edge, index) => {
        const from = byId[edge.from];
        const to = byId[edge.to];
        if (!from || !to) return null;

        return (
          <line
            key={`${edge.from}-${edge.to}`}
            className={`ws-graph-edge${
              edge.verified ? "" : " ws-graph-edge--unverified"
            }${index < lines ? " is-visible" : ""}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
          />
        );
      })}

      {graph.nodes.map((node, index) => (
        <g
          key={node.id}
          className={`ws-graph-node${node.center ? " is-center" : ""}${
            index < nodes ? " is-visible" : ""
          }`}
        >
          <circle cx={node.x} cy={node.y} r={node.r} />
          <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central">
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
