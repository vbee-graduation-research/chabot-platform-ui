'use client';

import { useState } from 'react';
import CompactCheckbox from '@/components/ui/compact-checkbox';
import { Pencil, Plus, X } from 'lucide-react';
import type { MappingField } from '@/types/node-configuration';
import MappingDialog from './data-transform-mapping-dialog';

export default function MappingList({
  mappings,
  onChange,
  error,
}: {
  mappings: MappingField[];
  onChange: (mappings: MappingField[]) => void;
  error?: string;
}) {
  const [editing, setEditing] = useState<MappingField | 'new' | null>(null);

  function saveMapping(mapping: MappingField) {
    onChange(
      editing === 'new'
        ? [...mappings, mapping]
        : mappings.map((item) => (item.id === mapping.id ? mapping : item)),
    );
    setEditing(null);
  }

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
          onClick={() => setEditing('new')}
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
            <button
              type="button"
              onClick={() => setEditing(mapping)}
              className="min-w-0 flex-1 cursor-pointer truncate text-left text-body-m"
              title={mapping.target}
            >
              {mapping.target}
            </button>
            <div className="flex gap-cp-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
              <button
                type="button"
                aria-label={`Sửa ${mapping.target}`}
                onClick={() => setEditing(mapping)}
                className="cursor-pointer"
              >
                <Pencil size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={`Xóa ${mapping.target}`}
                onClick={() =>
                  onChange(mappings.filter((item) => item.id !== mapping.id))
                }
                className="cursor-pointer"
              >
                <X size={18} aria-hidden="true" className="text-cp-critical" />
              </button>
            </div>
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
        {error || 'Thêm, sửa hoặc bật/tắt từng trường đích.'}
      </p>
      {editing && (
        <MappingDialog
          mapping={editing === 'new' ? undefined : editing}
          existingTargets={mappings
            .filter((item) => editing === 'new' || item.id !== editing.id)
            .map((item) => item.target)}
          onSave={saveMapping}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}
