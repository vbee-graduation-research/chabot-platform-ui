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
        Prompt (User Message)
      </label>
      <div className="flex h-9 items-center overflow-hidden rounded-cp-sm border border-cp-border-strong bg-cp-surface focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-cp-focus">
        <span
          aria-hidden="true"
          className="flex h-full items-center border-r border-cp-border bg-cp-surface-alt px-cp-2 text-body-s text-cp-subtle italic"
        >
          fx
        </span>
        <Input
          id={id}
          value={value}
          onValueChange={onChange}
          aria-describedby={`${id}-hint`}
          autoComplete="off"
          spellCheck={false}
          className="h-full min-w-0 flex-1 bg-transparent px-cp-3 font-mono text-body-s text-cp-text focus-visible:outline-none"
        />
      </div>
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        {'Dùng {{ $json.userprompt }} để lấy nội dung từ trường userprompt.'}
      </p>
    </div>
  );
}
