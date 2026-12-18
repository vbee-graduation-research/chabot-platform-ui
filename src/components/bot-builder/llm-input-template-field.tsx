'use client';

import { Input } from '@base-ui/react/input';
import { useId } from 'react';

type LlmInputTemplateFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function LlmInputTemplateField({
  value,
  onChange,
}: LlmInputTemplateFieldProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-cp-2">
      <label htmlFor={id} className="text-label-m">
        Template đầu vào
      </label>
      <Input
        id={id}
        value={value}
        onValueChange={onChange}
        aria-describedby={`${id}-hint`}
        autoComplete="off"
        spellCheck={false}
        className="h-9 w-full rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text"
      />
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        Tên trường trong JSON chứa nội dung đầu vào, mặc định là userprompt.
      </p>
    </div>
  );
}
