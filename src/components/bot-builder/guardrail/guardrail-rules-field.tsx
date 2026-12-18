'use client';

import { Checkbox } from '@base-ui/react/checkbox';
import Image from 'next/image';
import { useId } from 'react';
import type { GuardrailRule } from '@/types/bot-builder';

type GuardrailRulesFieldProps = {
  rules: readonly GuardrailRule[];
  onChange: (rules: GuardrailRule[]) => void;
};

export default function GuardrailRulesField({
  rules,
  onChange,
}: GuardrailRulesFieldProps) {
  const id = useId();

  return (
    <div
      role="group"
      aria-labelledby={`${id}-label`}
      aria-describedby={`${id}-hint`}
      className="flex flex-col gap-cp-2"
    >
      <div className="flex h-9 items-center gap-cp-2">
        <p id={`${id}-label`} className="flex-1 text-label-m">
          Quy tắc kiểm tra <span aria-hidden="true">*</span>
        </p>
        {/* TODO: Enable when custom rules can be created. */}
        <button
          type="button"
          disabled
          aria-label="Thêm quy tắc"
          className="flex size-9 shrink-0 cursor-not-allowed items-center justify-center rounded-cp-sm opacity-60"
        >
          <Image
            src="/icons/bot-builder/plus.svg"
            width={24}
            height={24}
            alt=""
          />
        </button>
      </div>
      <ul className="flex flex-col gap-cp-2">
        {rules.map((rule) => (
          <li key={rule.id}>
            <label className="flex cursor-pointer items-center gap-cp-2">
              <span
                data-enabled={rule.enabled}
                className="flex h-9 min-w-0 flex-1 items-center rounded-cp-sm border-[0.5px] border-cp-border-strong bg-cp-surface px-cp-3 text-body-m text-cp-text data-[enabled=false]:border-cp-border data-[enabled=false]:bg-cp-surface-alt data-[enabled=false]:text-cp-muted"
              >
                {rule.label}
              </span>
              <Checkbox.Root
                checked={rule.enabled}
                onCheckedChange={(enabled) =>
                  onChange(
                    rules.map((item) =>
                      item.id === rule.id ? { ...item, enabled } : item,
                    ),
                  )
                }
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-cp-border-strong bg-cp-surface data-checked:border-cp-accent data-checked:bg-cp-accent"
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
            </label>
          </li>
        ))}
      </ul>
      <p id={`${id}-hint`} className="text-body-s text-cp-subtle">
        Bật/tắt từng quy tắc kiểm tra.
      </p>
    </div>
  );
}
