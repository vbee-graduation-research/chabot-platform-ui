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

export type GuardrailViolationAction = 'block' | 'redact' | 'warn';

export type GuardrailRule = {
  id: string;
  label: string;
  enabled: boolean;
};

export type GuardrailConfig = {
  onViolation: GuardrailViolationAction;
  inputText: string;
  rules: GuardrailRule[];
};

export type NodeConfigMap = {
  llm: LlmConfig;
  agent: null;
  'input-guardrail': GuardrailConfig;
};

export type NodeKind = keyof NodeConfigMap;
