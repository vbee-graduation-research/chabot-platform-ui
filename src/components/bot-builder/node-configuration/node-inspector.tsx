'use client';

import { useState } from 'react';
import { Check, X } from 'lucide-react';
import Button from '@/components/ui/button';
import FormField from '@/components/ui/form-field';
import { useNodeConfiguration } from '@/hooks/use-node-configuration';
import type { NodeConfiguration, NodeType } from '@/types/node-configuration';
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
  const [saved, setSaved] = useState<NodeConfiguration | null>(null);
  const [attemptedSave, setAttemptedSave] = useState(false);

  function save() {
    setAttemptedSave(true);
    const valid = form.validate();
    if (!valid || !name.trim()) {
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
