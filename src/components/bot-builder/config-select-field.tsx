'use client';

import { Select } from '@base-ui/react/select';
import Image from 'next/image';
import { useId, useRef } from 'react';
import SelectMenu from './select-menu';

type ConfigSelectFieldProps<T extends string> = {
  label: string;
  hint: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
};

export default function ConfigSelectField<T extends string>({
  label,
  hint,
  value,
  options,
  onChange,
}: ConfigSelectFieldProps<T>) {
  const id = useId();
  const container = useRef<HTMLDivElement>(null);
  return (
    <div ref={container} className="flex flex-col gap-cp-2">
      <label id={`${id}-label`} htmlFor={id} className="text-label-m">
        {label}
      </label>
      <Select.Root<T>
        value={value}
        items={options}
        onValueChange={(next) => {
          if (next !== null) onChange(next);
        }}
        modal={false}
      >
        <Select.Trigger
          id={id}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-hint`}
          className="group flex h-9 w-full cursor-pointer items-center justify-between gap-cp-3 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text transition-colors hover:border-cp-accent data-popup-open:border-cp-accent"
        >
          <Select.Value className="truncate" />
          <Image
            src="/icons/bot-builder/select-chevron.svg"
            width={16}
            height={16}
            alt=""
            className="shrink-0 transition-transform group-data-popup-open:rotate-180"
          />
        </Select.Trigger>
        <SelectMenu container={container} label={label} options={options} />
      </Select.Root>
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        {hint}
      </p>
    </div>
  );
}
