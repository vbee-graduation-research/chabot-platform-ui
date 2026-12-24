import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { NodeDefinition as FormDefinition } from '@/types/node-configuration';
import { getConfigurationErrors } from '@/utils/node-configuration';
import DataTransformMappings, {
  hasEnabledMapping,
} from './data-transform/data-transform-mappings';
import NodeCard from './node-card';
import { humanApprovalDefinition } from './human-approval/human-approval-definition';
import { memoryDefinition } from './memory/memory-definition';
import { dataTransformDefinition } from './data-transform/data-transform-definition';
import NodeInspector from './node-inspector';
import type { FlowNode, NodeConfigMap, NodeKind } from '@/types/bot-builder';
import GuardrailNode from './guardrail/guardrail-node';
import GuardrailNodeConfig from './guardrail/guardrail-node-config';
import LlmNode from './llm/llm-node';
import LlmNodeConfig from './llm/llm-node-config';
import AgentNode from './agent/agent-node';
import AgentNodeConfig from './agent/agent-node-config';
import StartNode from './start/start-node';
import StartNodeConfig from './start/start-node-config';
import EndNode from './end/end-node';
import EndNodeConfig from './end/end-node-config';
import HttpRequestNode from './http-request/http-request-node';
import HttpRequestNodeConfig from './http-request/http-request-node-config';
import { START_MESSAGE_INPUT } from '@/utils/start-config';

type NodeDefinition<K extends NodeKind> = {
  label: string;
  typeLabel: string;
  typeIcon: string | LucideIcon;
  defaultName: string;
  defaultConfig: NodeConfigMap[K];
  typedPorts?: boolean;
  hasInput?: boolean;
  hasOutput?: boolean;
  renderNode: (title: string, config?: NodeConfigMap[K]) => ReactNode;
  renderConfig?: (
    config: NodeConfigMap[K],
    onChange: (patch: Partial<NodeConfigMap[K]>) => void,
    onDelete: () => void,
  ) => ReactNode;
};

type ConfigurableKind = 'human-approval' | 'memory' | 'data-transform';

function configurableNode<K extends ConfigurableKind>(
  definition: FormDefinition,
  defaultConfig: NodeConfigMap[K],
  options?: {
    renderFields: (
      config: NodeConfigMap[K],
      onChange: (patch: Partial<NodeConfigMap[K]>) => void,
    ) => ReactNode;
    hasValidFields: (config: NodeConfigMap[K]) => boolean;
  },
): NodeDefinition<K> {
  return {
    label: definition.title,
    typeLabel: definition.label,
    typeIcon: definition.icon,
    defaultName: definition.label,
    defaultConfig,
    typedPorts: true,
    renderNode: (title, config) => (
      <NodeCard
        typeLabel={definition.title}
        icon={definition.icon}
        iconClassName="bg-cp-accent-soft text-cp-accent"
        title={title}
        summary={
          config &&
          Object.keys(
            getConfigurationErrors(
              definition.resolveFields?.(config.values) ?? definition,
              config,
            ),
          ).length === 0 &&
          (options?.hasValidFields(config) ?? true)
            ? 'Đã cấu hình'
            : 'Chưa cấu hình'
        }
      />
    ),
    renderConfig: (config, onChange, onDelete) => (
      <NodeInspector
        definition={definition}
        config={config}
        onChange={onChange}
        onDelete={onDelete}
      >
        {options?.renderFields(config, onChange)}
      </NodeInspector>
    ),
  };
}

// Single place to register a node kind: add its config type, then an entry here.
export const NODE_REGISTRY: { [K in NodeKind]: NodeDefinition<K> } = {
  'human-approval': configurableNode<'human-approval'>(
    humanApprovalDefinition,
    {
      values: {
        approval_title: 'Duyệt yêu cầu hoàn tiền',
        approver_role: 'admin',
        message:
          'Tóm tắt yêu cầu:\n{{input.message}}\nMã yêu cầu: {{input.request_id}}',
        timeout_seconds: '300',
        on_timeout: 'timeout',
        attachments: '{{input.context}}',
        require_rejection_reason: 'required',
      },
      optional: {},
    },
  ),
  memory: configurableNode<'memory'>(memoryDefinition, {
    values: {
      memory_type: 'short_term',
      operation: 'read',
      session_id: '{{input.session_id}}',
      max_messages: '20',
      ttl_seconds: '3600',
      storage: 'in_memory',
      namespace: 'chat_history',
      custom_variables: '',
      user_id: '{{input.user_id}}',
      query: '{{user.message}}',
      max_memories: '5',
      similarity_threshold: '0.75',
    },
    optional: { max_memories: true },
  }),
  'data-transform': configurableNode<'data-transform'>(
    dataTransformDefinition,
    {
      values: {
        mode: 'map',
        source: '{{input.data}}',
        missing_policy: 'error',
        keep_unmapped: 'remove',
        default_value: '',
        strict_cast: 'true',
      },
      optional: {},
      mappings: [
        {
          id: 'full_name',
          target: 'full_name',
          dataType: 'string',
          expression: '{{item.name}}',
          defaultValue: '',
          enabled: true,
        },
        {
          id: 'age',
          target: 'age',
          dataType: 'number',
          expression: '{{item.age}}',
          defaultValue: '',
          enabled: true,
        },
      ],
    },
    {
      renderFields: (config, onChange) => (
        <DataTransformMappings config={config} onChange={onChange} />
      ),
      hasValidFields: hasEnabledMapping,
    },
  ),
  start: {
    label: 'Bắt đầu',
    typeLabel: 'Bắt đầu',
    typeIcon: '/icons/bot-builder/start-chat.svg',
    defaultName: 'Bắt đầu hội thoại',
    defaultConfig: { inputs: [START_MESSAGE_INPUT], historyLimit: 10 },
    hasInput: false,
    renderNode: (title) => <StartNode title={title} />,
    renderConfig: (config, onChange) => (
      <StartNodeConfig config={config} onChange={onChange} />
    ),
  },
  end: {
    label: 'Kết thúc',
    typeLabel: 'Kết thúc',
    typeIcon: '/icons/bot-builder/end-chat.svg',
    defaultName: 'Kết thúc hội thoại',
    defaultConfig: {
      responseContent: '',
      streaming: false,
      showCitations: false,
      fallbackMessage: '',
    },
    hasInput: true,
    hasOutput: false,
    renderNode: (title) => <EndNode title={title} />,
    renderConfig: (config, onChange) => (
      <EndNodeConfig config={config} onChange={onChange} />
    ),
  },
  llm: {
    label: 'LLM',
    typeLabel: 'LLM',
    typeIcon: '/icons/bot-builder/llm-badge.svg',
    defaultName: 'Soạn câu trả lời',
    defaultConfig: {
      systemPrompt: '',
      modelId: '',
      inputTemplate: '{{ $json.userprompt }}',
      temperature: 0.3,
      topP: 1,
      maxTokens: 1024,
      outputFormat: 'text',
    },
    renderNode: (title) => <LlmNode title={title} />,
    renderConfig: (config, onChange) => (
      <LlmNodeConfig config={config} onChange={onChange} />
    ),
  },
  agent: {
    label: 'AI Agent',
    typeLabel: 'Agent',
    typeIcon: '/icons/bot-builder/agent-users.svg',
    defaultName: 'Hỗ trợ khách hàng',
    defaultConfig: {
      instructions: '',
      modelId: 'gpt-4.1',
      allowedTools: ['knowledge-retrieval', 'http-request'],
      maxSteps: 6,
      memoryMode: 'none',
      errorHandling: 'stop',
      approvalMode: 'write',
    },
    renderNode: (title) => <AgentNode title={title} />,
    renderConfig: (config, onChange) => (
      <AgentNodeConfig config={config} onChange={onChange} />
    ),
  },
  'http-request': {
    label: 'HTTP Request',
    typeLabel: 'HTTP Request',
    typeIcon: '/icons/bot-builder/http-request.svg',
    defaultName: 'Gọi API',
    defaultConfig: {
      method: 'GET',
      url: '',
      auth: {
        type: 'none',
        credentialId: '',
      },
      queryParams: [],
      headers: [],
      body: {
        type: 'none',
        content: '',
        formParams: [],
      },
      response: {
        type: 'json',
        dataPath: 'data.results',
        outputVariable: 'httpResponse',
      },
      advanced: {
        timeoutMs: 1000,
        maxRetries: 3,
        retryDelayMs: 1000,
      },
    },
    renderNode: (title) => <HttpRequestNode title={title} />,
    renderConfig: (config, onChange) => (
      <HttpRequestNodeConfig config={config} onChange={onChange} />
    ),
  },
  'input-guardrail': {
    label: 'Input Guardrail',
    typeLabel: 'Bảo vệ đầu vào',
    typeIcon: '/icons/bot-builder/shield-badge.svg',
    defaultName: 'Kiểm tra đầu vào',
    defaultConfig: {
      onViolation: 'block',
      inputText: '{{input.message}}',
      rules: [
        { id: 'toxicity', label: 'Nội dung độc hại', enabled: true },
        { id: 'prompt-injection', label: 'Prompt injection', enabled: true },
        { id: 'pii', label: 'Thông tin cá nhân (PII)', enabled: true },
        { id: 'banned-topics', label: 'Chủ đề bị cấm', enabled: false },
      ],
    },
    renderNode: (title) => <GuardrailNode title={title} />,
    renderConfig: (config, onChange) => (
      <GuardrailNodeConfig config={config} onChange={onChange} />
    ),
  },
};

export function isNodeKind(value: string): value is NodeKind {
  return Object.hasOwn(NODE_REGISTRY, value);
}

export function nodeKindByLabel(label: string): NodeKind | undefined {
  return (Object.keys(NODE_REGISTRY) as NodeKind[]).find(
    (kind) => NODE_REGISTRY[kind].label === label,
  );
}

export function renderNodeConfig<K extends NodeKind>(
  node: FlowNode<K>,
  onChange: (patch: Partial<NodeConfigMap[K]>) => void,
  onDelete: () => void,
): ReactNode {
  const definition: NodeDefinition<K> = NODE_REGISTRY[node.kind];
  return definition.renderConfig?.(node.config, onChange, onDelete) ?? null;
}

export function renderNodeCard<K extends NodeKind>(node: FlowNode<K>) {
  const definition: NodeDefinition<K> = NODE_REGISTRY[node.kind];
  return definition.renderNode(node.name.trim() || 'Chưa đặt tên', node.config);
}
