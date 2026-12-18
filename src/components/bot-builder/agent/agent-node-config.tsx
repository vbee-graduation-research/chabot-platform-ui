import type { AgentConfig } from '@/types/bot-builder';
import ConfigTextarea from '../config-textarea';
import ModelSelect from '../model-select';
import { LLM_MODEL_OPTIONS } from '@/utils/llm-models';
import AgentToolsField from './agent-tools-field';
import AgentAdvancedConfig from './agent-advanced-config';

type AgentNodeConfigProps = {
  config: AgentConfig;
  onChange: (patch: Partial<AgentConfig>) => void;
};

export default function AgentNodeConfig({
  config,
  onChange,
}: AgentNodeConfigProps) {
  return (
    <>
      <ModelSelect
        value={config.modelId}
        options={LLM_MODEL_OPTIONS}
        hint="Model cần hỗ trợ gọi công cụ. Danh sách mẫu; chưa kết nối nhà cung cấp."
        onChange={(modelId) => onChange({ modelId })}
      />
      <AgentToolsField
        value={config.allowedTools}
        onChange={(allowedTools) => onChange({ allowedTools })}
      />
      <ConfigTextarea
        label="Hướng dẫn Agent"
        hint="Mô tả vai trò, nhiệm vụ và nguyên tắc Agent cần tuân theo."
        value={config.instructions}
        onChange={(instructions) => onChange({ instructions })}
        required
      />
      <AgentAdvancedConfig config={config} onChange={onChange} />
    </>
  );
}
