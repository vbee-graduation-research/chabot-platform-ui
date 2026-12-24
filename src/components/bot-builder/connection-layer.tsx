import type { ConnectionDraft, FlowEdge, FlowNode } from '@/types/bot-builder';
import { useId } from 'react';
import { portColors } from '@/utils/flow-graph';
import {
  connectionPath,
  outputPosition,
  inputPosition,
} from '@/utils/node-connections';

type ConnectionLayerProps = {
  nodes: readonly FlowNode[];
  edges: readonly FlowEdge[];
  draft: ConnectionDraft | null;
  onRemove: (id: string) => void;
};

export default function ConnectionLayer({
  nodes,
  edges,
  draft,
  onRemove,
}: ConnectionLayerProps) {
  const arrowId = useId();
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const source = draft && byId.get(draft.source);
  const target = draft?.target && byId.get(draft.target);
  const routes = edges.flatMap((edge) => {
    const from = byId.get(edge.source),
      to = byId.get(edge.target);
    if (!from || !to) return [];
    const start = outputPosition(from);
    return [
      {
        id: edge.id,
        start,
        end: inputPosition(to),
        dataType: edge.dataType,
        label: `Xóa kết nối ${from.name} → ${to.name}`,
      },
    ];
  });
  const previewEnd =
    draft && source && (target ? inputPosition(target) : draft.point);
  return (
    <svg
      aria-label="Đường nối giữa các node"
      className="pointer-events-none absolute top-0 left-0 size-px overflow-visible fill-none stroke-cp-accent stroke-2"
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX={10}
          refY={5}
          markerWidth={6}
          markerHeight={6}
          orient="auto"
        >
          <path
            d="M 0 0 L 8 5 L 0 10 Z"
            className="fill-cp-accent stroke-none"
          />
        </marker>
      </defs>
      {routes.map((route) => (
        <path
          key={route.id}
          data-flow-edge={route.id}
          d={connectionPath(route.start, route.end)}
          markerEnd={`url(#${arrowId})`}
          style={
            route.dataType ? { stroke: portColors[route.dataType] } : undefined
          }
          className={
            route.dataType
              ? 'cursor-pointer [pointer-events:stroke]'
              : undefined
          }
          role={route.dataType ? 'button' : undefined}
          tabIndex={route.dataType ? 0 : undefined}
          aria-label={route.dataType ? route.label : undefined}
          onPointerDown={
            route.dataType ? (event) => event.stopPropagation() : undefined
          }
          onDoubleClick={route.dataType ? () => onRemove(route.id) : undefined}
          onKeyDown={
            route.dataType
              ? (event) => {
                  if (event.key === 'Delete' || event.key === 'Enter') {
                    event.preventDefault();
                    onRemove(route.id);
                  }
                }
              : undefined
          }
        />
      ))}
      {source && previewEnd && (
        <path
          data-connection-preview
          strokeDasharray="6 4"
          d={connectionPath(outputPosition(source), previewEnd)}
          markerEnd={`url(#${arrowId})`}
        />
      )}
    </svg>
  );
}
