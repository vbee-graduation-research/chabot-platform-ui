import type {
  FieldDefinition,
  NodeConfiguration,
  NodeDefinition,
  NodeType,
} from '@/types/node-configuration';

export const nodeNameField = (initialValue: string): FieldDefinition => ({
  key: 'node_name',
  label: 'Tên bước',
  initialValue,
  helper: 'Tên hiển thị trong luồng.',
  requiredError: 'Nhập tên bước trước khi lưu.',
});

export function selectOptions(...entries: [string, string][]) {
  return entries.map(([value, label]) => ({ value, label }));
}

export function getFieldError(field: FieldDefinition, value: string) {
  if (!value.trim()) return field.requiredError ?? 'Nhập giá trị.';
  const number = Number(value);
  if (
    field.numeric === 'positive-integer' &&
    (!Number.isInteger(number) || number <= 0)
  ) {
    return 'Nhập số nguyên lớn hơn 0.';
  }
  if (
    field.numeric === 'ratio' &&
    (!Number.isFinite(number) || number < 0 || number > 1)
  ) {
    return 'Nhập giá trị từ 0 đến 1.';
  }
  return '';
}

export function createNodeConfiguration(
  type: NodeType,
  definition: NodeDefinition,
): NodeConfiguration {
  return {
    values: Object.fromEntries(
      [...definition.coreFields, ...definition.optionalFields].map((field) => [
        field.key,
        field.initialValue,
      ]),
    ),
    optional: {},
    mappings:
      type === 'data-transform'
        ? [
            {
              id: 'full_name',
              target: 'full_name',
              dataType: 'string',
              expression: '{{item.name}}',
              defaultValue: '',
              enabled: true,
            },
            {
              id: 'age',
              target: 'age',
              dataType: 'number',
              expression: '{{item.age}}',
              defaultValue: '',
              enabled: true,
            },
          ]
        : [],
  };
}

export function getConfigurationErrors(
  fields: Pick<NodeDefinition, 'coreFields' | 'optionalFields'>,
  config: {
    values: Record<string, string | undefined>;
    optional: Record<string, boolean | undefined>;
  },
) {
  const active = fields.coreFields;
  return Object.fromEntries(
    active.flatMap((field) => {
      if (field.key === 'node_name') return [];
      const error = getFieldError(field, config.values[field.key] ?? '');
      return error ? [[field.key, error]] : [];
    }),
  );
}
