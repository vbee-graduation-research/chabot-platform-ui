import type { AgentConfig } from '@/types/bot-builder';
import ConfigTextarea from '../config-textarea';

type AgentNodeConfigProps = {
  config: AgentConfig;
  onChange: (patch: Partial<AgentConfig>) => void;
};

export default function AgentNodeConfig({
  config,
  onChange,
}: AgentNodeConfigProps) {
  return (
    <ConfigTextarea
      label="Hướng dẫn Agent"
      hint="Mô tả vai trò, nhiệm vụ và nguyên tắc Agent cần tuân theo."
      value={config.instructions}
      onChange={(instructions) => onChange({ instructions })}
      required
    />
  );
}
