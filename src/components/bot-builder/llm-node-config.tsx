import Image from 'next/image';
import type { LlmConfig } from '@/types/bot-builder';
import LlmPromptField from './llm-prompt-field';
import LlmModelField from './llm-model-field';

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
      <h3 className="text-label-l">Soạn câu trả lời</h3>
      <span className="inline-flex min-h-7 items-center gap-[6px] rounded-cp-sm border border-cp-border bg-cp-surface-alt px-[10px] py-[3px] text-label-m text-cp-muted">
        <Image
          src="/icons/bot-builder/llm-badge.svg"
          width={14}
          height={14}
          alt=""
        />
        LLM
      </span>
      <LlmModelField
        value={config.modelId}
        onChange={(modelId) => onChange({ modelId })}
      />
      <LlmPromptField
        value={config.systemPrompt}
        onChange={(systemPrompt) => onChange({ systemPrompt })}
      />
    </>
  );
}
