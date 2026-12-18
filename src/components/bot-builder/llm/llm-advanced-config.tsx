'use client';

import { Collapsible } from '@base-ui/react/collapsible';
import { Field } from '@base-ui/react/field';
import Image from 'next/image';
import type { LlmConfig } from '@/types/bot-builder';
import ConfigNumberField from '../config-number-field';

type LlmAdvancedConfigProps = {
  config: LlmConfig;
  onChange: (patch: Partial<LlmConfig>) => void;
};

export default function LlmAdvancedConfig({
  config,
  onChange,
}: LlmAdvancedConfigProps) {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-cp-3 text-left text-label-l">
        Cài đặt nâng cao (4)
        <span className="text-meta-s group-data-panel-open:hidden">
          Mở rộng ↓
        </span>
        <span className="hidden text-meta-s group-data-panel-open:inline">
          Thu gọn ↑
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel className="space-y-cp-3 pt-cp-3">
        <ConfigNumberField
          label="Temperature"
          hint="Mức ngẫu nhiên khi sinh (0–2)."
          min={0}
          max={2}
          value={config.temperature}
          onChange={(temperature) => onChange({ temperature })}
        />
        <ConfigNumberField
          label="Top P"
          hint="Tinh chỉnh nếu cần (0–1)."
          min={0}
          max={1}
          value={config.topP}
          onChange={(topP) => onChange({ topP })}
        />
        <ConfigNumberField
          label="Giới hạn phản hồi"
          hint="Số token tối đa, là số nguyên dương."
          min={1}
          max={Number.MAX_SAFE_INTEGER}
          integer
          value={config.maxTokens}
          onChange={(maxTokens) => onChange({ maxTokens })}
        />
        <Field.Root className="flex flex-col gap-cp-2">
          <Field.Label className="text-label-m">Định dạng đầu ra</Field.Label>
          <div className="relative min-w-0">
            <Field.Control
              render={<select />}
              value={config.outputFormat}
              onChange={(event) =>
                onChange({
                  outputFormat: event.target.value as 'text' | 'json',
                })
              }
              className="h-9 w-full appearance-none rounded-cp-sm border border-cp-border-strong bg-cp-surface pr-10 pl-cp-3 text-body-m text-cp-text"
            >
              <option value="text">Văn bản</option>
              <option value="json">JSON</option>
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
            Có thể chọn JSON.
          </Field.Description>
        </Field.Root>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
