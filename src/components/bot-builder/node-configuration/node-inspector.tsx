'use client';

import { useState } from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { Check, X } from 'lucide-react';
import Button from '@/components/ui/button';
import { useNodeConfiguration } from '@/hooks/use-node-configuration';
import type { NodeConfiguration, NodeType } from '@/types/node-configuration';
import DraftNotice from './draft-notice';
import {
  CoreParameterFields,
  OptionalParameterFields,
} from './node-parameter-fields';

export default function NodeInspector({
  type,
  initial,
  name,
  onSave,
  onDelete,
}: {
  type: NodeType;
  initial?: NodeConfiguration;
  name: string;
  onSave: (configuration: NodeConfiguration) => void;
  onDelete: () => void;
}) {
  const form = useNodeConfiguration(type, initial);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [saved, setSaved] = useState<NodeConfiguration | null>(null);
  const [attemptedSave, setAttemptedSave] = useState(false);

  function save() {
    setAttemptedSave(true);
    const valid = form.validate();
    if (!valid || !name.trim()) {
      setAdvancedOpen(true);
      return;
    }
    onSave({
      ...form.configuration,
      values: { ...form.configuration.values, node_name: name },
    });
    setSaved(form.configuration);
  }

  return (
    <section
      aria-label={`Tham số ${form.definition.title}`}
      className="space-y-cp-4"
    >
      {attemptedSave && !name.trim() && (
        <p role="alert" className="text-body-s text-cp-critical">
          Nhập tên bước trước khi lưu.
        </p>
      )}
      <CoreParameterFields type={type} form={form} />
      <Collapsible.Root open={advancedOpen} onOpenChange={setAdvancedOpen}>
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
        <Button variant="primary" icon={Check} onClick={save}>
          Lưu bước
        </Button>
        <Button icon={X} onClick={onDelete}>
          Xóa bước
        </Button>
      </div>
      {saved === form.configuration && (
        <p role="status" className="text-body-s text-cp-success">
          Đã lưu bước vào bản nháp.
        </p>
      )}
    </section>
  );
}
