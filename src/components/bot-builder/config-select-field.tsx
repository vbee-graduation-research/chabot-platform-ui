'use client';

import { Field } from '@base-ui/react/field';
import Image from 'next/image';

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
  return (
    <Field.Root className="flex flex-col gap-cp-2">
      <Field.Label className="text-label-m">{label}</Field.Label>
      <div className="relative min-w-0">
        <Field.Control
          render={<select />}
          value={value}
          onChange={(event) => onChange(event.target.value as T)}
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
