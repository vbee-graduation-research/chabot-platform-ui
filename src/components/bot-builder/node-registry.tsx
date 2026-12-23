import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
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
import { START_MESSAGE_INPUT } from '@/utils/start-config';
import { createNodeConfiguration } from '@/utils/node-configuration';
import type { NodeType } from '@/types/node-configuration';
import NodeCard from './node-card';
import NodeInspector from './node-configuration/node-inspector';
import { nodeDefinitions } from './node-configuration/node-definitions';

type NodeDefinition<K extends NodeKind> = {
  label: string;
  typeLabel: string;
  typeIcon: string | LucideIcon;
  defaultName: string;
  defaultConfig: NodeConfigMap[K];
  hasInput?: boolean;
  hasOutput?: boolean;
  renderNode: (title: string, config?: NodeConfigMap[K]) => ReactNode;
  renderConfig?: (
    config: NodeConfigMap[K],
    onChange: (patch: Partial<NodeConfigMap[K]>) => void,
    context: { name: string; onDelete: () => void },
  ) => ReactNode;
};

function configurableNode<K extends NodeType>(kind: K): NodeDefinition<K> {
  const definition = nodeDefinitions[kind];
  return {
    label: definition.title,
    typeLabel: definition.label,
    typeIcon: definition.icon,
    defaultName: definition.label,
    defaultConfig: createNodeConfiguration(kind, definition),
    renderNode: (title, config) => (
      <NodeCard
        typeLabel={definition.title}
        icon={definition.icon}
        iconClassName="bg-cp-accent-soft text-cp-accent"
        title={title}
        summary={config?.configured ? 'Đã cấu hình' : 'Chưa cấu hình'}
      />
    ),
    renderConfig: (config, onChange, { name, onDelete }) => (
      <NodeInspector
        type={kind}
        initial={config}
        name={name}
        onSave={(configuration) =>
          onChange({ ...configuration, configured: true })
        }
        onDelete={onDelete}
      />
    ),
  };
}

// Single place to register a node kind: add its config type, then an entry here.
export const NODE_REGISTRY: { [K in NodeKind]: NodeDefinition<K> } = {
  'human-approval': configurableNode('human-approval'),
  memory: configurableNode('memory'),
  'data-transform': configurableNode('data-transform'),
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
  return (
    definition.renderConfig?.(node.config, onChange, {
      name: node.name,
      onDelete,
    }) ?? null
  );
}

export function renderNodeCard<K extends NodeKind>(node: FlowNode<K>) {
  const definition: NodeDefinition<K> = NODE_REGISTRY[node.kind];
  return definition.renderNode(node.name.trim() || 'Chưa đặt tên', node.config);
}
