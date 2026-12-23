import type { NodeConfiguration, NodeType } from './node-configuration';

export type Point = { x: number; y: number };
export type FlowDataType = 'object' | 'array';

export type FlowNode = {
  id: string;
  type: NodeType;
  position: Point;
  configuration: NodeConfiguration;
  configured: boolean;
};

export type FlowConnection = {
  sourceId: string;
  targetId: string;
  dataType: FlowDataType;
};
