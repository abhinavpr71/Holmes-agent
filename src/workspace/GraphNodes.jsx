import { Handle, Position } from "@xyflow/react";
import StatusBadge from "./StatusBadge.jsx";

function NodeCard({ data, selected, variant, children }) {
  const isSelected = selected || data.isSelected;

  return (
    <div
      role="button"
      tabIndex={0}
      className={`iw-node iw-node--${variant}${
        isSelected ? " iw-node--selected" : ""
      }`}
      onClick={(event) => {
        event.stopPropagation();
        data.onSelect?.();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          data.onSelect?.();
        }
      }}
      aria-label={`${data.label}: ${data.title}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="iw-node__handle"
        isConnectable={false}
      />
      {children}
      <Handle
        type="source"
        position={Position.Bottom}
        className="iw-node__handle"
        isConnectable={false}
      />
    </div>
  );
}

function QuestionNode({ data, selected }) {
  return (
    <NodeCard data={data} selected={selected} variant="question">
      <span className="iw-node__kind">{data.label}</span>
      <strong className="iw-node__title">{data.title}</strong>
      <span className="iw-node__meta">{data.meta}</span>
    </NodeCard>
  );
}

function SourceNode({ data, selected }) {
  return (
    <NodeCard data={data} selected={selected} variant="source">
      <span className="iw-node__kind">{data.label}</span>
      <strong className="iw-node__title">{data.title}</strong>
      <span className="iw-node__meta iw-node__meta--mono">{data.meta}</span>
    </NodeCard>
  );
}

function ClaimNode({ data, selected }) {
  return (
    <NodeCard data={data} selected={selected} variant="claim">
      <span className="iw-node__kind">{data.label}</span>
      <strong className="iw-node__title">{data.title}</strong>
      <span className="iw-node__footer">
        <StatusBadge verified={data.verified} />
        <span className="iw-node__count">
          {data.evidenceCount} {data.evidenceCount === 1 ? "source" : "sources"}
        </span>
      </span>
    </NodeCard>
  );
}

function EntityNode({ data, selected }) {
  return (
    <NodeCard data={data} selected={selected} variant="entity">
      <span className="iw-node__kind">{data.label}</span>
      <strong className="iw-node__title">{data.title}</strong>
      <span className="iw-node__meta">{data.meta}</span>
    </NodeCard>
  );
}

function GapNode({ data, selected }) {
  return (
    <NodeCard data={data} selected={selected} variant="gap">
      <span className="iw-node__kind">{data.label}</span>
      <strong className="iw-node__title">{data.title}</strong>
      <span className="iw-node__meta">{data.meta}</span>
    </NodeCard>
  );
}

export const workspaceNodeTypes = {
  question: QuestionNode,
  source: SourceNode,
  claim: ClaimNode,
  entity: EntityNode,
  gap: GapNode,
};
