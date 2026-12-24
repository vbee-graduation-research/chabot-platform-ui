'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import MappingDialog from './data-transform-mapping-dialog';
import CompactCheckbox from '@/components/ui/compact-checkbox';
import type { MappingField } from '@/types/node-configuration';

export default function MappingList({
  mappings,
  onChange,
  error,
}: {
  mappings: MappingField[];
  onChange: (mappings: MappingField[]) => void;
  error?: string;
}) {
  const [editing, setEditing] = useState(false);
  return (
    <section
      className="flex min-w-0 flex-col gap-cp-2"
      aria-label="Danh sách trường ánh xạ"
    >
      <div className="flex h-9 items-center justify-between gap-cp-2">
        <h3 className="text-label-m">Danh sách trường ánh xạ *</h3>
        <button
          type="button"
          aria-label="Thêm trường ánh xạ"
          onClick={() => setEditing(true)}
          className="flex size-9 cursor-pointer items-center justify-center rounded-cp-sm hover:bg-cp-surface-alt"
        >
          <Plus size={24} aria-hidden="true" />
        </button>
      </div>
      {mappings.length === 0 && (
        <p
          className={`flex h-9 items-center rounded-cp-sm border px-cp-3 text-body-m text-cp-subtle ${error ? 'border-2 border-cp-critical' : 'border-cp-border'}`}
        >
          Chưa có trường ánh xạ
        </p>
      )}
      {mappings.map((mapping) => (
        <div key={mapping.id} className="group flex items-center gap-cp-2">
          <div
            className={`flex h-9 min-w-0 flex-1 items-center gap-cp-2 rounded-cp-sm border px-cp-3 ${mapping.enabled ? 'border-cp-border-strong bg-cp-surface' : 'border-cp-border bg-cp-surface-alt text-cp-muted'}`}
          >
            <span className="min-w-0 flex-1 truncate text-body-m">
              {mapping.target}
            </span>
          </div>
          <CompactCheckbox
            label={`Áp dụng ${mapping.target}`}
            checked={mapping.enabled}
            onChange={(enabled) =>
              onChange(
                mappings.map((item) =>
                  item.id === mapping.id ? { ...item, enabled } : item,
                ),
              )
            }
          />
        </div>
      ))}
      <p
        className={`text-body-s ${error ? 'text-cp-critical' : 'text-cp-subtle'}`}
      >
        {error || 'Bật hoặc tắt từng trường đích.'}
      </p>
      {editing && (
        <MappingDialog
          existingTargets={mappings.map((item) => item.target)}
          onSave={(item) => {
            onChange([...mappings, item]);
            setEditing(false);
          }}
          onClose={() => setEditing(false)}
        />
      )}
    </section>
  );
}
