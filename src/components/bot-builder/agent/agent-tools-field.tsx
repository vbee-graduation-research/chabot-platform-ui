'use client';

import { Select } from '@base-ui/react/select';
import Image from 'next/image';
import { useId, useRef } from 'react';
import type { AgentToolId } from '@/types/bot-builder';
import SelectMenu from '../select-menu';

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
          className="group flex h-9 w-full cursor-pointer items-center justify-between gap-cp-3 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text transition-colors hover:border-cp-accent aria-invalid:border-cp-critical data-popup-open:border-cp-accent"
        >
          <Select.Value placeholder="Chọn công cụ" className="truncate" />
          <Image
            src="/icons/bot-builder/select-chevron.svg"
            width={16}
            height={16}
            alt=""
            className="shrink-0 transition-transform group-data-popup-open:rotate-180"
          />
        </Select.Trigger>
        <SelectMenu
          container={container}
          label="Công cụ được phép"
          options={tools}
        />
      </Select.Root>
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        {value.length === 0
          ? 'Chọn ít nhất một công cụ.'
          : 'Danh sách mẫu theo thiết kế; chưa kết nối công cụ.'}
      </p>
    </div>
  );
}
