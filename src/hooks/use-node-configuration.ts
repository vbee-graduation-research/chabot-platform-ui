import { useState } from 'react';
import type { NodeConfiguration, NodeType } from '@/types/node-configuration';
import { nodeDefinitions } from '@/components/bot-builder/node-configuration/node-definitions';
import {
  longTermCoreFields,
  longTermOperations,
  longTermOptionalFields,
} from '@/components/bot-builder/node-configuration/memory-definition';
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
  const isLongTerm = type === 'memory' && values.memory_type === 'long_term';
  const coreFields = (
    isLongTerm
      ? [
          ...definition.coreFields.slice(0, 2),
          {
            ...definition.coreFields[2],
            options: longTermOperations,
            helper: 'Truy xuất ký ức liên quan đến câu truy vấn.',
          },
          ...longTermCoreFields,
        ]
      : definition.coreFields
  ).filter((field) => field.key !== 'node_name');
  const errors = Object.fromEntries(
    [...coreFields].flatMap((field) => {
      const error = getFieldError(field, values[field.key] ?? '');
      return error ? [[field.key, error]] : [];
    }),
  );
  function setValue(key: string, value: string) {
    setConfiguration((current) => {
      const next = { ...current, values: { ...current.values, [key]: value } };
      if (key === 'memory_type') {
        const longTerm = value === 'long_term';
        next.values.operation = longTerm ? 'retrieve' : 'read';
        if (longTerm) {
          for (const field of [
            ...longTermCoreFields,
            ...longTermOptionalFields,
          ]) {
            next.values[field.key] ??= field.initialValue;
          }
          if (
            !Object.hasOwn(next.optional, 'max_memories') &&
            !Object.hasOwn(next.optional, 'similarity_threshold')
          ) {
            next.optional = {
              ...next.optional,
              max_memories: true,
              similarity_threshold: false,
            };
          }
        }
      }
      return next;
    });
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
