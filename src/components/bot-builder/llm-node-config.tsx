import type { LlmConfig } from '@/types/bot-builder';
import LlmPromptField from './llm-prompt-field';
import LlmModelField from './llm-model-field';
import LlmInputTemplateField from './llm-input-template-field';
import LlmAdvancedConfig from './llm-advanced-config';

type LlmNodeConfigProps = {
  config: LlmConfig;
  onChange: (patch: Partial<LlmConfig>) => void;
};

export default function LlmNodeConfig({
  config,
  onChange,
}: LlmNodeConfigProps) {
  return (
    <>
      <LlmModelField
        value={config.modelId}
        onChange={(modelId) => onChange({ modelId })}
      />
      <LlmPromptField
        value={config.systemPrompt}
        onChange={(systemPrompt) => onChange({ systemPrompt })}
      />
      <LlmInputTemplateField
        value={config.inputTemplate}
        onChange={(inputTemplate) => onChange({ inputTemplate })}
      />
      <LlmAdvancedConfig config={config} onChange={onChange} />
    </>
  );
}
