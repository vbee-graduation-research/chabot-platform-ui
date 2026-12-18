export type FlowNode<K extends NodeKind = NodeKind> = {
  id: string;
  kind: K;
  name: string;
  x: number;
  y: number;
  config: NodeConfigMap[K];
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

export type GuardrailConfig = {
  inputText: string;
};

export type AgentConfig = {
  instructions: string;
};

export type NodeConfigMap = {
  llm: LlmConfig;
  agent: AgentConfig;
  'input-guardrail': GuardrailConfig;
};

export type NodeKind = keyof NodeConfigMap;
