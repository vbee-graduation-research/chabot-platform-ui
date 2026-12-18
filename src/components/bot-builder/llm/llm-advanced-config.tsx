'use client';

import { Collapsible } from '@base-ui/react/collapsible';
import type { LlmConfig } from '@/types/bot-builder';
import ConfigNumberField from '../config-number-field';
import ConfigSelectField from '../config-select-field';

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
        <ConfigSelectField<LlmConfig['outputFormat']>
          label="Định dạng đầu ra"
          hint="Có thể chọn JSON."
          value={config.outputFormat}
          options={[
            { value: 'text', label: 'Văn bản' },
            { value: 'json', label: 'JSON' },
          ]}
          onChange={(outputFormat) => onChange({ outputFormat })}
        />
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
