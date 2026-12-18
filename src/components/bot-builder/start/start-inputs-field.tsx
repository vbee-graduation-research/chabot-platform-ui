'use client';

import Image from 'next/image';
import { useId, useRef, useState } from 'react';
import type { StartInput } from '@/types/bot-builder';
import { createStartInput, startInputError } from '@/utils/start-config';
import StartInputRow from './start-input-row';

export default function StartInputsField({
  inputs,
  onChange,
}: {
  inputs: StartInput[];
  onChange: (inputs: StartInput[]) => void;
}) {
  const id = useId();
  const addButton = useRef<HTMLButtonElement>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  return (
    <section
      aria-labelledby={`${id}-label`}
      aria-describedby={`${id}-hint`}
      className="flex flex-col gap-cp-2"
    >
      <div className="flex items-center justify-between">
        <h4 id={`${id}-label`} className="text-label-m">
          Đầu vào
        </h4>
        <button
          ref={addButton}
          type="button"
          aria-label="Thêm đầu vào"
          onClick={() => {
            const input = createStartInput(inputs);
            onChange([...inputs, input]);
            setFocusId(input.id);
          }}
          className="flex size-9 cursor-pointer items-center justify-center rounded-cp-sm hover:bg-cp-surface-alt"
        >
          <Image
            src="/icons/bot-builder/plus.svg"
            width={24}
            height={24}
            alt=""
          />
        </button>
      </div>
      <ul className="space-y-cp-2">
        {inputs.map((input, index) => (
          <StartInputRow
            key={input.id}
            input={input}
            index={index}
            error={startInputError(input, inputs)}
            autoFocus={focusId === input.id}
            onChange={(patch) =>
              onChange(
                inputs.map((item) =>
                  item.id === input.id ? { ...item, ...patch } : item,
                ),
              )
            }
            onRemove={() => {
              onChange(inputs.filter((item) => item.id !== input.id));
              addButton.current?.focus();
            }}
          />
        ))}
      </ul>
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        Các đầu vào của hội thoại. Đánh dấu ô bên phải để bắt buộc nhập.
        user.message là tin nhắn hiện tại, luôn bắt buộc.
      </p>
    </section>
  );
}
