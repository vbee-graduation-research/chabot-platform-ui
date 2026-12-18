import type {
  GuardrailConfig,
  GuardrailViolationAction,
} from '@/types/bot-builder';
import ConfigSelect, { type ConfigSelectOption } from '../config-select';
import ConfigTextField from '../config-text-field';
import GuardrailRulesField from './guardrail-rules-field';

const VIOLATION_ACTIONS: readonly ConfigSelectOption<GuardrailViolationAction>[] =
  [
    { value: 'block', label: 'Chặn và trả lời mẫu' },
    { value: 'redact', label: 'Che dữ liệu rồi tiếp tục' },
    { value: 'warn', label: 'Chỉ cảnh báo' },
  ];

type GuardrailNodeConfigProps = {
  config: GuardrailConfig;
  onChange: (patch: Partial<GuardrailConfig>) => void;
};

export default function GuardrailNodeConfig({
  config,
  onChange,
}: GuardrailNodeConfigProps) {
  return (
    <>
      <ConfigSelect
        label="Hành động khi vi phạm"
        hint="Chặn / Che dữ liệu rồi tiếp tục / Chỉ cảnh báo."
        value={config.onViolation}
        options={VIOLATION_ACTIONS}
        onChange={(onViolation) => onChange({ onViolation })}
        required
      />
      <ConfigTextField
        label="Nội dung cần kiểm tra"
        hint="Biến chứa tin nhắn của người dùng."
        value={config.inputText}
        onChange={(inputText) => onChange({ inputText })}
        required
      />
      <GuardrailRulesField
        rules={config.rules}
        onChange={(rules) => onChange({ rules })}
      />
    </>
  );
}
