'use client';

import { LLM_MODEL_OPTIONS } from '@/utils/llm-models';
import ModelSelect from '../model-select';

type LlmModelFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function LlmModelField({ value, onChange }: LlmModelFieldProps) {
  return (
    <ModelSelect
      value={value}
      options={LLM_MODEL_OPTIONS}
      onChange={onChange}
    />
  );
}
