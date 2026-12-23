'use client';

import { Checkbox } from '@base-ui/react/checkbox';
import Image from 'next/image';
import { useId, useRef } from 'react';
import type { StartInput } from '@/types/bot-builder';
import { START_MESSAGE_INPUT } from '@/utils/start-config';

type StartInputRowProps = {
  input: StartInput;
  index: number;
  error?: string;
  autoFocus: boolean;
  onChange: (patch: Partial<Omit<StartInput, 'id'>>) => void;
  onRemove: () => void;
};

export default function StartInputRow({
  input,
  index,
  error,
  autoFocus,
  onChange,
  onRemove,
}: StartInputRowProps) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const locked = input.id === START_MESSAGE_INPUT.id;
  return (
    <li className="space-y-cp-1">
      <div className="flex items-center gap-cp-3">
        <div
          data-invalid={!!error}
          className="flex h-9 min-w-0 flex-1 items-center gap-cp-1 rounded-cp-sm border border-cp-border-strong bg-cp-surface px-cp-2 focus-within:outline focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-cp-accent"
        >
          <input
            ref={field}
            aria-label={
              locked ? 'Đầu vào mặc định' : `Tên đầu vào ${index + 1}`
            }
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            readOnly={locked}
            autoFocus={autoFocus}
            autoComplete="off"
            spellCheck={false}
            value={input.name}
            onChange={(event) => onChange({ name: event.target.value })}
            className="h-full min-w-0 flex-1 rounded-cp-sm bg-transparent text-body-m text-cp-text outline-none ring-0"
          />
          {!locked && (
            <>
              <button
                type="button"
                aria-label={`Sửa đầu vào ${index + 1}`}
                onClick={() => {
                  field.current?.focus();
                  field.current?.select();
                }}
                className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded hover:bg-cp-surface-alt"
              >
                <Image
                  src="/icons/bot-builder/edit.svg"
                  width={18}
                  height={18}
                  alt=""
                />
              </button>
              <button
                type="button"
                aria-label={`Xóa đầu vào ${index + 1}`}
                onClick={onRemove}
                className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded hover:bg-cp-critical-soft"
              >
                <Image
                  src="/icons/bot-builder/trash.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </button>
            </>
          )}
        </div>
        {!locked && (
          <Checkbox.Root
            aria-label={`Bắt buộc: ${input.name || `đầu vào ${index + 1}`}`}
            checked={input.required}
            onCheckedChange={(required) => onChange({ required })}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-cp-border-strong bg-cp-surface data-checked:border-cp-accent data-checked:bg-cp-accent"
          >
            <Checkbox.Indicator>
              <Image
                src="/icons/bot-builder/check.svg"
                width={18}
                height={18}
                alt=""
              />
            </Checkbox.Indicator>
          </Checkbox.Root>
        )}
      </div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-body-s text-cp-critical"
        >
          {error}
        </p>
      )}
    </li>
  );
}
