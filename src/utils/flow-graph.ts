import type {
  FlowConnection,
  FlowDataType,
  FlowNode,
  Point,
} from '@/types/flow';
import type { Viewport } from './canvas-viewport';

export const FLOW_NODE_WIDTH = 316;
export const FLOW_NODE_HEIGHT = 124;
export const NODE_DRAG_TYPE = 'application/x-chatbot-node';

export const portColors: Record<FlowDataType, string> = {
  object: 'var(--cp-accent)',
  array: 'var(--cp-info)',
};

export function getPortTypes(
  node: FlowNode,
  connections: FlowConnection[],
): { inputTypes: FlowDataType[]; outputType: FlowDataType } {
  if (node.type !== 'data-transform') {
    return {
      inputTypes: ['object'],
      outputType: node.type === 'memory' ? 'array' : 'object',
    };
  }
  const linkedType =
    connections.find((edge) => edge.targetId === node.id)?.dataType ??
    connections.find((edge) => edge.sourceId === node.id)?.dataType;
  return {
    inputTypes: linkedType ? [linkedType] : ['object', 'array'],
    outputType: linkedType ?? 'object',
  };
}

export function getConnection(
  nodes: FlowNode[],
  connections: FlowConnection[],
  sourceId: string,
  targetId: string,
): FlowConnection | string {
  const source = nodes.find((node) => node.id === sourceId);
  const target = nodes.find((node) => node.id === targetId);
  if (!source || !target) return 'Không tìm thấy node.';
  if (sourceId === targetId) return 'Không thể nối node với chính nó.';
  if (
    connections.some(
      (edge) => edge.sourceId === sourceId && edge.targetId === targetId,
    )
  )
    return 'Hai node đã được nối.';

  const dataType = getPortTypes(source, connections).outputType;
  if (!getPortTypes(target, connections).inputTypes.includes(dataType)) {
    return `Kiểu đầu ra ${dataType.toUpperCase()} không khớp với đầu vào.`;
  }

  const visited = new Set<string>();
  const remaining = [targetId];
  while (remaining.length) {
    const id = remaining.pop()!;
    if (id === sourceId) return 'Kết nối này tạo vòng lặp trong luồng.';
    if (visited.has(id)) continue;
    visited.add(id);
    remaining.push(
      ...connections
        .filter((edge) => edge.sourceId === id)
        .map((edge) => edge.targetId),
    );
  }
  return { sourceId, targetId, dataType };
}

export function getPortPosition(node: FlowNode, output = false): Point {
  return {
    x: node.position.x + (output ? FLOW_NODE_WIDTH : 0),
    y: node.position.y + FLOW_NODE_HEIGHT / 2,
  };
}

export function toCanvasPoint(point: Point, viewport: Viewport): Point {
  return {
    x: (point.x - viewport.x) / viewport.zoom,
    y: (point.y - viewport.y) / viewport.zoom,
  };
}

export function constrainNodePosition(
  position: Point,
  viewport: Viewport,
  width: number,
  height: number,
): Point {
  const min = toCanvasPoint({ x: 0, y: 0 }, viewport);
  const max = toCanvasPoint({ x: width, y: height }, viewport);
  return {
    x: Math.max(min.x, Math.min(position.x, max.x - FLOW_NODE_WIDTH)),
    y: Math.max(min.y, Math.min(position.y, max.y - FLOW_NODE_HEIGHT)),
  };
}

export function connectionPath(from: Point, to: Point) {
  const offset = Math.max(40, Math.abs(to.x - from.x) / 2);
  return `M ${from.x} ${from.y} C ${from.x + offset} ${from.y}, ${to.x - offset} ${to.y}, ${to.x} ${to.y}`;
}
