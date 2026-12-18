'use client';

import { Field } from '@base-ui/react/field';
import { Input } from '@base-ui/react/input';

type ConfigTextFieldProps = {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
};

export default function ConfigTextField({
  label,
  hint,
  value,
  onChange,
  required,
}: ConfigTextFieldProps) {
  return (
    <Field.Root className="flex flex-col gap-cp-2">
      <Field.Label className="text-label-m">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </Field.Label>
      <Input
        value={value}
        onValueChange={onChange}
        required={required}
        pattern={required ? '.*\\S.*' : undefined}
        autoComplete="off"
        spellCheck={false}
        className="h-9 w-full rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text"
      />
      <Field.Description className="text-body-s text-cp-subtle">
        {hint}
      </Field.Description>
    </Field.Root>
  );
}
