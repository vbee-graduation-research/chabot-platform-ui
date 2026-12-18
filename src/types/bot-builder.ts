export type FlowNode<TConfig> = {
  id: string;
  name: string;
  x: number;
  y: number;
  config: TConfig;
};

export type LlmConfig = {
  systemPrompt: string;
  modelId: string;
  inputTemplate: string;
  temperature: number | null;
  topP: number | null;
  maxTokens: number | null;
  outputFormat: 'text' | 'json';
};
