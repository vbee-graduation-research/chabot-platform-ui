import type { ModelOption } from '@/types/llm-model';

// TODO: Replace the design-only catalog with models granted by the provider API.
export const LLM_MODEL_OPTIONS: readonly ModelOption[] = [
  {
    id: 'gpt-4.1',
    label: 'GPT-4.1',
    provider: 'OpenAI',
    description: 'Model theo thiết kế',
  },
  {
    id: 'gpt-4o',
    label: 'GPT-4o',
    provider: 'OpenAI',
    description: 'Lựa chọn khác',
  },
  {
    id: 'gpt-4o-mini',
    label: 'GPT-4o mini',
    provider: 'OpenAI',
    description: 'Lựa chọn gọn nhẹ',
  },
  {
    id: 'claude-sonnet',
    label: 'Claude Sonnet',
    provider: 'Nhà cung cấp khác',
    description: 'Chưa kết nối nhà cung cấp',
    disabled: true,
  },
];
