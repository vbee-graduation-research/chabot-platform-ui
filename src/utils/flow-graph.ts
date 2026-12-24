import type { FlowDataType, FlowEdge, FlowNode } from '@/types/bot-builder';

type NodePorts = Pick<FlowNode, 'id' | 'kind'>;
type EdgePorts = Pick<FlowEdge, 'source' | 'target' | 'dataType'>;

export const portColors: Record<FlowDataType, string> = {
  object: 'var(--cp-accent)',
  array: 'var(--cp-info)',
};

export function getPortTypes(
  node: NodePorts,
  connections: readonly EdgePorts[],
): { inputTypes: FlowDataType[]; outputType: FlowDataType } {
  if (node.kind !== 'data-transform') {
    return {
      inputTypes: ['object'],
      outputType: node.kind === 'memory' ? 'array' : 'object',
    };
  }
  const linkedType =
    connections.find((edge) => edge.dataType && edge.target === node.id)
      ?.dataType ??
    connections.find((edge) => edge.dataType && edge.source === node.id)
      ?.dataType;
  return {
    inputTypes: linkedType ? [linkedType] : ['object', 'array'],
    outputType: linkedType ?? 'object',
  };
}

export function validateTypedConnection(
  source: NodePorts,
  target: NodePorts,
  connections: readonly EdgePorts[],
): { dataType?: FlowDataType; error?: string } {
  const dataType = getPortTypes(source, connections).outputType;
  if (!getPortTypes(target, connections).inputTypes.includes(dataType)) {
    return {
      error: `Kiểu đầu ra ${dataType.toUpperCase()} không khớp với đầu vào.`,
    };
  }

  return { dataType };
}

export function wouldCreateCycle(
  source: string,
  target: string,
  connections: readonly Pick<FlowEdge, 'source' | 'target'>[],
) {
  const visited = new Set<string>();
  const remaining = [target];
  while (remaining.length) {
    const id = remaining.pop()!;
    if (id === source) return true;
    if (visited.has(id)) continue;
    visited.add(id);
    remaining.push(
      ...connections
        .filter((edge) => edge.source === id)
        .map((edge) => edge.target),
    );
  }
  return false;
}
