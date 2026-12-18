import type { FlowEdge } from '@/types/bot-builder';

type Point = { x: number; y: number };

export function canConnect(
  edges: readonly FlowEdge[],
  source: string,
  target: string,
) {
  return (
    source !== target &&
    !edges.some((edge) => edge.source === source && edge.target === target)
  );
}

export function outputPosition(node: Point): Point {
  // Shared NodeCard: 312 × 120; the drag handle is at right center.
  return { x: node.x + 312, y: node.y + 60 };
}

export function inputPosition(node: Point): Point {
  return { x: node.x, y: node.y + 60 };
}

export function connectionPath(source: Point, target: Point) {
  const bend = Math.max(
    48,
    Math.hypot(target.x - source.x, target.y - source.y) / 2,
  );
  return `M ${source.x} ${source.y} C ${source.x + bend} ${source.y}, ${target.x - bend} ${target.y}, ${target.x} ${target.y}`;
}
