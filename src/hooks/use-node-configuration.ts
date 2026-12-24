import type { NodeDefinition } from '@/types/node-configuration';
import { getConfigurationErrors } from '@/utils/node-configuration';

export type InspectorConfig = {
  values: Record<string, string | undefined>;
  optional: Record<string, boolean | undefined>;
};

export function useNodeConfiguration<Config extends InspectorConfig>(
  definition: NodeDefinition,
  config: Config,
  onChange: (patch: Partial<Config>) => void,
) {
  const fields = definition.resolveFields?.(config.values) ?? definition;
  const coreFields = fields.coreFields;
  const { optionalFields } = fields;
  const errors = getConfigurationErrors(fields, config);

  function setValue(key: string, value: string) {
    if (
      !coreFields.some((field) => field.key === key) &&
      !optionalFields.some((field) => field.key === key)
    )
      return;
    const values = { ...config.values, [key]: value };
    definition.updateValues?.(values, key);
    onChange({ ...config, values });
  }

  return {
    configuration: config,
    definition,
    coreFields,
    optionalFields,
    setOptional: (key: string, enabled: boolean) =>
      onChange({ ...config, optional: { ...config.optional, [key]: enabled } }),
    errors,
    setValue,
  };
}

export type NodeConfigurationForm = ReturnType<typeof useNodeConfiguration>;
