'use client';

import { Select } from '@base-ui/react/select';
import Image from 'next/image';
import { useId, useRef } from 'react';
import type { AgentToolId } from '@/types/bot-builder';

const tools: { value: AgentToolId; label: string }[] = [
  { value: 'knowledge-retrieval', label: 'Knowledge Retrieval' },
  { value: 'http-request', label: 'HTTP Request' },
];

type AgentToolsFieldProps = {
  value: AgentToolId[];
  onChange: (value: AgentToolId[]) => void;
};

export default function AgentToolsField({
  value,
  onChange,
}: AgentToolsFieldProps) {
  const id = useId();
  const container = useRef<HTMLDivElement>(null);
  return (
    <div ref={container} className="flex flex-col gap-cp-2">
      <label id={`${id}-label`} htmlFor={id} className="text-label-m">
        Công cụ được phép <span aria-hidden="true">*</span>
      </label>
      <Select.Root<AgentToolId, true>
        multiple
        required
        modal={false}
        items={tools}
        value={value}
        onValueChange={onChange}
      >
        <Select.Trigger
          id={id}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-hint`}
          aria-invalid={value.length === 0 || undefined}
          className="flex h-9 w-full cursor-pointer items-center justify-between gap-cp-3 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text aria-invalid:border-cp-critical"
        >
          <Select.Value placeholder="Chọn công cụ" className="truncate" />
          <Image
            src="/icons/bot-builder/select-chevron.svg"
            width={16}
            height={16}
            alt=""
          />
        </Select.Trigger>
        <Select.Portal container={container}>
          <Select.Positioner
            alignItemWithTrigger={false}
            sideOffset={4}
            className="z-20 w-(--anchor-width)"
          >
            <Select.Popup className="max-h-(--available-height) overflow-y-auto rounded-cp-sm border border-cp-border bg-cp-surface p-cp-1 shadow-lg">
              <Select.List aria-label="Công cụ được phép">
                {tools.map((tool) => (
                  <Select.Item
                    key={tool.value}
                    value={tool.value}
                    className="flex min-h-10 cursor-pointer items-center justify-between gap-cp-2 rounded-cp-sm px-cp-3 text-body-s data-highlighted:bg-cp-surface-alt"
                  >
                    <Select.ItemText>{tool.label}</Select.ItemText>
                    <Select.ItemIndicator>✓</Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        {value.length === 0
          ? 'Chọn ít nhất một công cụ.'
          : 'Danh sách mẫu theo thiết kế; chưa kết nối công cụ.'}
      </p>
    </div>
  );
}
