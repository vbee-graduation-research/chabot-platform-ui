'use client';

import type { ReactNode } from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { X } from 'lucide-react';
import Button from '@/components/ui/button';
import {
  useNodeConfiguration,
  type InspectorConfig,
} from '@/hooks/use-node-configuration';
import type { NodeDefinition } from '@/types/node-configuration';
import DraftNotice from './draft-notice';
import {
  CoreParameterFields,
  OptionalParameterFields,
} from './node-parameter-fields';

export default function NodeInspector<Config extends InspectorConfig>({
  definition,
  config,
  onChange,
  onDelete,
  children,
}: {
  definition: NodeDefinition;
  config: Config;
  onChange: (patch: Partial<Config>) => void;
  onDelete: () => void;
  children?: ReactNode;
}) {
  const form = useNodeConfiguration(definition, config, onChange);

  return (
    <section
      aria-label={`Tham số ${form.definition.title}`}
      className="space-y-cp-4"
    >
      <CoreParameterFields form={form} />
      {children}
      <Collapsible.Root>
        <Collapsible.Trigger className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-cp-3 text-left text-label-l">
          Cài đặt nâng cao ({form.optionalFields.length})
          <span className="text-meta-s group-data-panel-open:hidden">
            Mở rộng ↓
          </span>
          <span className="hidden text-meta-s group-data-panel-open:inline">
            Thu gọn ↑
          </span>
        </Collapsible.Trigger>
        <Collapsible.Panel className="pt-cp-3">
          <OptionalParameterFields form={form} />
        </Collapsible.Panel>
      </Collapsible.Root>
      <DraftNotice />
      <div className="flex flex-wrap gap-cp-3">
        <Button icon={X} onClick={onDelete}>
          Xóa bước
        </Button>
      </div>
    </section>
  );
}
