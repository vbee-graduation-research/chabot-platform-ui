export type FlowNode<TConfig> = {
  id: string;
  x: number;
  y: number;
  config: TConfig;
};

export type LlmConfig = {
  systemPrompt: string;
  modelId: string;
};
