'use client';

import { X } from 'lucide-react';
import Button from '@/components/ui/button';
import FormField from '@/components/ui/form-field';
import {
  useNodeConfiguration,
  type InspectorConfig,
} from '@/hooks/use-node-configuration';
import type { NodeDefinition } from '@/types/node-configuration';
export default function NodeInspector<Config extends InspectorConfig>({
  definition,
  config,
  onChange,
  onDelete,
}: {
  definition: NodeDefinition;
  config: Config;
  onChange: (patch: Partial<Config>) => void;
  onDelete: () => void;
}) {
  const form = useNodeConfiguration(definition, config, onChange);

  return (
    <section
      aria-label={`Tham số ${form.definition.title}`}
      className="space-y-cp-4"
    >
      <div className="grid gap-cp-4">
        {form.coreFields.map((field) => (
          <FormField
            key={field.key}
            label={field.label}
            value={form.configuration.values[field.key] ?? ''}
            onChange={(value) => form.setValue(field.key, value)}
            required={!!field.requiredError}
            helper={field.helper}
            error={form.errors[field.key]}
            placeholder={field.placeholder}
            options={field.options}
            multiline={field.multiline}
            numeric={!!field.numeric}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-cp-3">
        <Button icon={X} onClick={onDelete}>
          Xóa bước
        </Button>
      </div>
    </section>
  );
}
