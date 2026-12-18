'use client';

import { Collapsible } from '@base-ui/react/collapsible';
import type { AgentConfig } from '@/types/bot-builder';
import ConfigNumberField from '../config-number-field';
import ConfigSelectField from '../config-select-field';

type AgentAdvancedConfigProps = {
  config: AgentConfig;
  onChange: (patch: Partial<AgentConfig>) => void;
};

export default function AgentAdvancedConfig({
  config,
  onChange,
}: AgentAdvancedConfigProps) {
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
          label="Số bước tối đa"
          hint="Giới hạn số bước Agent được thực hiện, là số nguyên dương."
          min={1}
          max={Number.MAX_SAFE_INTEGER}
          integer
          value={config.maxSteps}
          onChange={(maxSteps) => onChange({ maxSteps })}
        />
        <ConfigSelectField<AgentConfig['memoryMode']>
          label="Bộ nhớ hội thoại"
          hint="Chọn dùng bộ nhớ để giữ ngữ cảnh giữa các lượt."
          value={config.memoryMode}
          options={[
            { value: 'none', label: 'Không dùng bộ nhớ' },
            { value: 'conversation', label: 'Memory node' },
          ]}
          onChange={(memoryMode) => onChange({ memoryMode })}
        />
        <ConfigSelectField<AgentConfig['errorHandling']>
          label="Xử lý lỗi"
          hint="Chọn hành vi khi Agent gặp lỗi."
          value={config.errorHandling}
          options={[
            { value: 'stop', label: 'Dừng và báo lỗi' },
            { value: 'continue', label: 'Tiếp tục luồng' },
          ]}
          onChange={(errorHandling) => onChange({ errorHandling })}
        />
        <ConfigSelectField<AgentConfig['approvalMode']>
          label="Yêu cầu phê duyệt"
          hint="Chọn thao tác cần Human Approval trước khi thực hiện."
          value={config.approvalMode}
          options={[
            { value: 'write', label: 'Bật cho thao tác ghi' },
            { value: 'always', label: 'Tất cả thao tác' },
            { value: 'never', label: 'Không yêu cầu' },
          ]}
          onChange={(approvalMode) => onChange({ approvalMode })}
        />
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
