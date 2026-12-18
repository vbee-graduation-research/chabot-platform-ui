'use client';

import { Field } from '@base-ui/react/field';
import { NumberField } from '@base-ui/react/number-field';

type ConfigNumberFieldProps = {
  label: string;
  hint: string;
  value: number | null;
  min: number;
  max: number;
  integer?: boolean;
  onChange: (value: number | null) => void;
};

export default function ConfigNumberField({
  label,
  hint,
  value,
  min,
  max,
  integer = false,
  onChange,
}: ConfigNumberFieldProps) {
  const missing = value === null;
  return (
    <Field.Root className="flex flex-col gap-cp-2">
      <Field.Label className="text-label-m">{label}</Field.Label>
      <NumberField.Root
        value={value}
        onValueChange={onChange}
        min={min}
        max={max}
        step={integer ? 1 : 0.1}
        smallStep={integer ? 1 : 0.01}
        required
        locale="en-US"
        format={{
          useGrouping: false,
          maximumFractionDigits: integer ? 0 : 20,
        }}
        className="min-w-0"
      >
        <NumberField.Input
          aria-invalid={missing || undefined}
          className="h-9 w-full rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text aria-invalid:border-cp-critical"
        />
      </NumberField.Root>
      <Field.Description className="text-body-s text-cp-subtle">
        {missing ? 'Nhập giá trị trong khoảng cho phép.' : hint}
      </Field.Description>
    </Field.Root>
  );
}
