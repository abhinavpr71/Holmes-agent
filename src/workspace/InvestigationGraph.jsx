import { useEffect, useMemo } from "react";
import {
  Background,
  BackgroundVariant,
  BaseEdge,
  Controls,
  EdgeLabelRenderer,
  ReactFlow,
  ReactFlowProvider,
  getBezierPath,
  useNodesInitialized,
  useReactFlow,
} from "@xyflow/react";
import { workspaceNodeTypes } from "./GraphNodes.jsx";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function WorkspaceEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}) {
  const [path, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature: 0.18,
  });

  const classes = ["iw-edge", `iw-edge--${data.kind}`];
  if (data.kind === "relates") {
    classes.push(data.verified ? "iw-edge--verified" : "iw-edge--unverified");
  }
  if (selected || data.isSelected) classes.push("iw-edge--selected");

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        className={classes.join(" ")}
        interactionWidth={28}
      />
      {data.label ? (
        <EdgeLabelRenderer>
          <span
            className="iw-edge__label"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            }}
          >
            {data.label}
          </span>
        </EdgeLabelRenderer>
      ) : null}
    </>
  );
}

const edgeTypes = { workspace: WorkspaceEdge };

function GraphCanvas({
  nodes,
  edges,
  selection,
  onSelect,
  autoFit,
  revealStep,
  fitSignal,
}) {
  const { fitView } = useReactFlow();
  const nodesInitialized = useNodesInitialized();

  const displayNodes = useMemo(
    () =>
      nodes.map((node) => {
        const isSelected =
          selection?.kind === "node" && selection.id === node.id;
        return {
          ...node,
          selected: isSelected,
          data: {
            ...node.data,
            isSelected,
            onSelect: () => onSelect({ kind: "node", id: node.id }),
          },
        };
      }),
    [nodes, onSelect, selection],
  );

  const displayEdges = useMemo(
    () =>
      edges.map((edge) => {
        const isSelected =
          selection?.kind === "edge" && selection.id === edge.id;
        return {
          ...edge,
          selected: isSelected,
          data: { ...edge.data, isSelected },
        };
      }),
    [edges, selection],
  );

  const fitOptions = useMemo(
    () => ({
      padding: 0.16,
      maxZoom: 1.05,
      duration: prefersReducedMotion() ? 0 : 420,
    }),
    [],
  );

  useEffect(() => {
    if (!nodesInitialized || !autoFit) return;
    fitView(fitOptions);
  }, [autoFit, fitOptions, fitView, nodesInitialized, revealStep]);

  useEffect(() => {
    if (!nodesInitialized || fitSignal === 0) return;
    fitView({ ...fitOptions, maxZoom: 1.1 });
  }, [fitOptions, fitSignal, fitView, nodesInitialized]);

  return (
    <div
      className="iw-canvas"
      role="region"
      aria-label="Investigation graph. Pan and zoom to explore, then select a node or edge for details."
    >
      <ReactFlow
        nodes={displayNodes}
        edges={displayEdges}
        nodeTypes={workspaceNodeTypes}
        edgeTypes={edgeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable
        zoomOnScroll
        fitView
        fitViewOptions={{ padding: 0.16, maxZoom: 1.05 }}
        minZoom={0.25}
        maxZoom={1.6}
        onEdgeClick={(_event, edge) =>
          onSelect({ kind: "edge", id: edge.id })
        }
        onPaneClick={() => onSelect(null)}
        attributionPosition="bottom-right"
        proOptions={{ hideAttribution: false }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1.2}
          color="#dededa"
        />
        <Controls position="bottom-left" showInteractive={false} />
      </ReactFlow>
    </div>
  );
}

export default function InvestigationGraph(props) {
  return (
    <ReactFlowProvider>
      <GraphCanvas {...props} />
    </ReactFlowProvider>
  );
}
