import type {
  FieldDefinition,
  NodeDefinition,
} from '@/types/node-configuration';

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

export function getConfigurationErrors(
  fields: Pick<NodeDefinition, 'coreFields' | 'optionalFields'>,
  config: {
    values: Record<string, string | undefined>;
    optional: Record<string, boolean | undefined>;
  },
) {
  const active = [
    ...fields.coreFields,
    ...fields.optionalFields.filter(({ key }) => config.optional[key]),
  ];
  return Object.fromEntries(
    active.flatMap((field) => {
      const error = getFieldError(field, config.values[field.key] ?? '');
      return error ? [[field.key, error]] : [];
    }),
  );
}
