import type { MappingField } from './node-configuration';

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

export type HttpRequestMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type HttpAuthType = 'none' | 'api_key' | 'bearer' | 'basic' | 'oauth2';

export type HttpBodyType = 'none' | 'json' | 'form-urlencoded' | 'raw';

export type HttpResponseType = 'json' | 'text';

export type HttpRequestParam = {
  id: string;
  key: string;
  value: string;
};

export type HttpAuthConfig = {
  type: HttpAuthType;
  credentialId: string;
};

export type HttpRequestBody = {
  type: HttpBodyType;
  content: string;
  formParams: HttpRequestParam[];
};

export type HttpResponseConfig = {
  type: HttpResponseType;
  dataPath: string;
  outputVariable: string;
};

export type HttpAdvancedConfig = {
  timeoutMs: number;
  maxRetries: number;
  retryDelayMs: number;
};

export type HttpRequestConfig = {
  method: HttpRequestMethod;
  url: string;
  auth: HttpAuthConfig;
  queryParams: HttpRequestParam[];
  headers: HttpRequestParam[];
  body: HttpRequestBody;
  response: HttpResponseConfig;
  advanced: HttpAdvancedConfig;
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

type NodeFields<Values> = {
  values: Values;
  optional: Partial<Record<keyof Values, boolean>>;
};

export type HumanApprovalConfig = NodeFields<{
  approval_title: string;
  approver_role: string;
  message: string;
  timeout_seconds: string;
  on_timeout: string;
  attachments: string;
  require_rejection_reason: string;
}>;

export type MemoryConfig = NodeFields<{
  memory_type: string;
  operation: string;
  session_id: string;
  max_messages: string;
  ttl_seconds: string;
  storage: string;
  namespace: string;
  custom_variables: string;
  user_id?: string;
  query?: string;
  max_memories?: string;
  similarity_threshold?: string;
}>;

export type DataTransformConfig = NodeFields<{
  mode: string;
  source: string;
  missing_policy: string;
  keep_unmapped: string;
  default_value: string;
  strict_cast: string;
}> & { mappings: MappingField[] };

export type NodeConfigMap = {
  'human-approval': HumanApprovalConfig;
  memory: MemoryConfig;
  'data-transform': DataTransformConfig;
  start: StartConfig;
  end: EndConfig;
  llm: LlmConfig;
  agent: AgentConfig;
  'http-request': HttpRequestConfig;
  'input-guardrail': GuardrailConfig;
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
