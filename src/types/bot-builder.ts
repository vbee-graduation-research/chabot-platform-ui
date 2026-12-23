import type { NodeConfiguration } from './node-configuration';

export type ConfigurableNodeConfig = NodeConfiguration & {
  configured?: boolean;
};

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

export type AgentToolId = 'knowledge-retrieval' | 'http-request';

export type AgentConfig = {
  instructions: string;
  modelId: string;
  allowedTools: AgentToolId[];
  maxSteps: number | null;
  memoryMode: 'none' | 'conversation';
  errorHandling: 'stop' | 'continue';
  approvalMode: 'write' | 'always' | 'never';
};

export type StartInput = { id: string; name: string; required: boolean };

export type StartConfig = {
  inputs: StartInput[];
  historyLimit: number;
};

export type EndConfig = {
  responseContent: string;
  streaming: boolean;
  showCitations: boolean;
  fallbackMessage: string;
};

export type NodeConfigMap = {
  start: StartConfig;
  end: EndConfig;
  llm: LlmConfig;
  agent: AgentConfig;
  'input-guardrail': GuardrailConfig;
  'human-approval': ConfigurableNodeConfig;
  memory: ConfigurableNodeConfig;
  'data-transform': ConfigurableNodeConfig;
};

export type NodeKind = keyof NodeConfigMap;

export type FlowDataType = 'object' | 'array';

export type FlowEdge = {
  id: string;
  source: string;
  target: string;
  dataType?: FlowDataType;
};
export type ConnectionDraft = {
  source: string;
  target: string | null;
  point: { x: number; y: number };
};
