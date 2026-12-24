import type { LucideIcon } from 'lucide-react';
import type { SelectOption } from '@/components/ui/form-field';

export type NodeType = 'human-approval' | 'memory' | 'data-transform';

export type FieldDefinition = {
  key: string;
  label: string;
  initialValue: string;
  helper: string;
  requiredError?: string;
  placeholder?: string;
  options?: SelectOption[];
  multiline?: boolean;
  numeric?: 'positive-integer' | 'ratio';
  menuDescription?: string;
};

export type MappingField = {
  id: string;
  target: string;
  dataType: string;
  expression: string;
  defaultValue: string;
  enabled: boolean;
};

export type NodeConfiguration = {
  values: Record<string, string>;
  optional: Record<string, boolean>;
  mappings: MappingField[];
};

export type NodeDefinition = {
  resolveFields?: (
    values: Record<string, string | undefined>,
  ) => Pick<NodeDefinition, 'coreFields' | 'optionalFields'>;
  updateValues?: (
    values: Record<string, string | undefined>,
    key: string,
  ) => void;
  title: string;
  label: string;
  icon: LucideIcon;
  coreFields: FieldDefinition[];
  optionalFields: FieldDefinition[];
};
