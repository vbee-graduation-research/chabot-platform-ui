import { useState } from 'react';
import type { NodeConfiguration, NodeType } from '@/types/node-configuration';
import { nodeDefinitions } from '@/components/bot-builder/node-configuration/node-definitions';
import {
  createNodeConfiguration,
  getFieldError,
} from '@/utils/node-configuration';

export function useNodeConfiguration(
  type: NodeType,
  initial?: NodeConfiguration,
) {
  const definition = nodeDefinitions[type];
  const [configuration, setConfiguration] = useState(
    () => initial ?? createNodeConfiguration(type, definition),
  );
  const [validated, setValidated] = useState(false);
  const { values } = configuration;
  const coreFields = definition.coreFields.filter(
    (field) => field.key !== 'node_name',
  );
  const errors = Object.fromEntries(
    [...coreFields].flatMap((field) => {
      const error = getFieldError(field, values[field.key] ?? '');
      return error ? [[field.key, error]] : [];
    }),
  );
  function setValue(key: string, value: string) {
    setConfiguration((current) => ({
      ...current,
      values: { ...current.values, [key]: value },
    }));
  }

  function validate() {
    setValidated(true);
    return Object.keys(errors).length === 0;
  }

  return {
    configuration,
    definition,
    coreFields,
    errors: validated ? errors : {},
    setValue,
    validate,
  };
}

export type NodeConfigurationForm = ReturnType<typeof useNodeConfiguration>;
