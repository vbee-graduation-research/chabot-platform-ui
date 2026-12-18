'use client';

import { Field } from '@base-ui/react/field';
import Image from 'next/image';

export type ConfigSelectOption<T extends string> = {
  value: T;
  label: string;
};

type ConfigSelectProps<T extends string> = {
  label: string;
  hint: string;
  value: T;
  options: readonly ConfigSelectOption<T>[];
  onChange: (value: T) => void;
  required?: boolean;
};

export default function ConfigSelect<T extends string>({
  label,
  hint,
  value,
  options,
  onChange,
  required,
}: ConfigSelectProps<T>) {
  return (
    <Field.Root className="flex flex-col gap-cp-2">
      <Field.Label className="text-label-m">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </Field.Label>
      <div className="relative min-w-0">
        <Field.Control
          render={<select />}
          value={value}
          required={required}
          onChange={(event) => {
            const option = options.find(
              (item) => item.value === event.target.value,
            );
            if (option) onChange(option.value);
          }}
          className="h-9 w-full appearance-none rounded-cp-sm border border-cp-border-strong bg-cp-surface pr-10 pl-cp-3 text-body-m text-cp-text"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Field.Control>
        <Image
          src="/icons/bot-builder/select-chevron.svg"
          width={16}
          height={16}
          alt=""
          className="pointer-events-none absolute top-[10px] right-cp-3"
        />
      </div>
      <Field.Description className="text-body-s text-cp-subtle">
        {hint}
      </Field.Description>
    </Field.Root>
  );
}
