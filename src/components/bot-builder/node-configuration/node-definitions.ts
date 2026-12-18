import type { NodeType } from '@/types/node-configuration';
import { humanApprovalDefinition } from './human-approval-definition';
import { memoryDefinition } from './memory-definition';
import { dataTransformDefinition } from './data-transform-definition';

export const nodeDefinitions = {
  'human-approval': humanApprovalDefinition,
  memory: memoryDefinition,
  'data-transform': dataTransformDefinition,
};

export function isNodeType(value: string): value is NodeType {
  return Object.hasOwn(nodeDefinitions, value);
}
