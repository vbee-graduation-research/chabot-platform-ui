import type { GuardrailConfig } from '@/types/bot-builder';
import ConfigTextField from '../config-text-field';

type GuardrailNodeConfigProps = {
  config: GuardrailConfig;
  onChange: (patch: Partial<GuardrailConfig>) => void;
};

export default function GuardrailNodeConfig({
  config,
  onChange,
}: GuardrailNodeConfigProps) {
  return (
    <ConfigTextField
      label="Nội dung cần kiểm tra"
      hint="Biến chứa tin nhắn của người dùng."
      value={config.inputText}
      onChange={(inputText) => onChange({ inputText })}
      required
    />
  );
}
