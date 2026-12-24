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
  const fields = definition;
  const coreFields = fields.coreFields.filter(
    (field) => field.key !== 'node_name',
  );

  const errors = getConfigurationErrors(fields, config);

  function setValue(key: string, value: string) {
    if (!coreFields.some((field) => field.key === key)) return;
    const values = { ...config.values, [key]: value };

    onChange({ ...config, values });
  }

  return {
    configuration: config,
    definition,
    coreFields,

    errors,
    setValue,
  };
}

export type NodeConfigurationForm = ReturnType<typeof useNodeConfiguration>;
