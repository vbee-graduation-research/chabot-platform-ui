'use client';

import { Combobox } from '@base-ui/react/combobox';
import Image from 'next/image';
import { useId, useRef } from 'react';
import type { ModelOption } from '@/types/llm-model';
import {
  selectIndicatorClassName,
  selectOptionClassName,
  selectPopupClassName,
} from './select-menu';

type ModelSelectProps = {
  value: string;
  options: readonly ModelOption[];
  onChange: (value: string) => void;
  hint?: string;
};

export default function ModelSelect({
  value,
  options,
  onChange,
  hint = 'Danh sách mẫu theo thiết kế; chưa kết nối nhà cung cấp.',
}: ModelSelectProps) {
  const id = useId();
  const container = useRef<HTMLDivElement>(null);
  const groups = [...new Set(options.map((option) => option.provider))].map(
    (provider) => ({
      provider,
      items: options.filter((option) => option.provider === provider),
    }),
  );

  return (
    <div ref={container} className="flex flex-col gap-cp-2">
      <Combobox.Root<ModelOption>
        items={groups}
        value={options.find((option) => option.id === value) ?? null}
        onValueChange={(option) => onChange(option?.id ?? '')}
        itemToStringLabel={(option) => option.label}
        itemToStringValue={(option) => option.id}
        filter={(option, query) =>
          `${option.label} ${option.provider}`
            .toLocaleLowerCase()
            .includes(query.trim().toLocaleLowerCase())
        }
      >
        <Combobox.Label className="text-label-m">
          Mô hình AI <span aria-hidden="true">*</span>
        </Combobox.Label>
        <Combobox.Trigger
          aria-describedby={`${id}-hint`}
          className="group flex h-9 w-full cursor-pointer items-center justify-between gap-cp-3 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text transition-colors hover:border-cp-accent data-popup-open:border-cp-accent"
        >
          <span className="truncate">
            <Combobox.Value>
              {(selected: ModelOption | null) =>
                selected?.label ?? 'Chọn mô hình'
              }
            </Combobox.Value>
          </span>
          <Image
            src="/icons/bot-builder/select-chevron.svg"
            width={16}
            height={16}
            alt=""
            className="shrink-0 transition-transform group-data-popup-open:rotate-180"
          />
        </Combobox.Trigger>
        <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
          {hint}
        </p>
        <Combobox.Portal container={container}>
          <Combobox.Positioner
            align="start"
            sideOffset={4}
            className="z-20 w-(--anchor-width)"
          >
            <Combobox.Popup
              aria-label="Chọn mô hình AI"
              className={`${selectPopupClassName} space-y-cp-2`}
            >
              <Combobox.Input
                aria-label="Tìm model"
                placeholder="Tìm model..."
                className="h-[42px] w-full rounded-cp-sm border border-cp-border bg-cp-surface-alt px-cp-3 text-body-s"
              />
              <p className="px-[6px] py-[5px] text-meta-s text-cp-muted">
                Chọn model cho bước sinh phản hồi
              </p>
              <Combobox.Empty className="text-body-s text-cp-muted">
                Không tìm thấy model.
              </Combobox.Empty>
              <Combobox.List>
                {(group: (typeof groups)[number]) => (
                  <Combobox.Group key={group.provider} items={group.items}>
                    <Combobox.GroupLabel className="px-cp-2 py-cp-1 text-meta-s font-semibold text-cp-muted uppercase">
                      {group.provider}
                    </Combobox.GroupLabel>
                    <Combobox.Collection>
                      {(option: ModelOption) => (
                        <Combobox.Item
                          key={option.id}
                          value={option}
                          disabled={option.disabled}
                          className={selectOptionClassName}
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block text-label-m">
                              {option.label}
                            </span>
                            <span className="block text-meta-s text-cp-muted">
                              {value === option.id
                                ? 'Model đang dùng'
                                : option.description}
                            </span>
                          </span>
                          <Combobox.ItemIndicator
                            className={selectIndicatorClassName}
                          >
                            ✓
                          </Combobox.ItemIndicator>
                        </Combobox.Item>
                      )}
                    </Combobox.Collection>
                  </Combobox.Group>
                )}
              </Combobox.List>
              <button
                type="button"
                disabled
                className="min-h-9 w-full cursor-not-allowed rounded-cp-sm bg-cp-surface-alt px-cp-3 text-left text-label-m text-cp-muted"
              >
                Quản lý kết nối model
              </button>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}
