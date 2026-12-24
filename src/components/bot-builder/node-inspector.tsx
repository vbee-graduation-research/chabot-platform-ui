'use client';

import { X } from 'lucide-react';
import Button from '@/components/ui/button';
import {
  useNodeConfiguration,
  type InspectorConfig,
} from '@/hooks/use-node-configuration';
import type { NodeDefinition } from '@/types/node-configuration';
import { CoreParameterFields } from './node-parameter-fields';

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
      <CoreParameterFields form={form} />
      <div className="flex flex-wrap gap-cp-3">
        <Button icon={X} onClick={onDelete}>
          Xóa bước
        </Button>
      </div>
    </section>
  );
}
