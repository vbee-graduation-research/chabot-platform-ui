import NodeCard from '../node-card';

type AgentNodeProps = {
  title?: string;
  summary?: string;
};

export default function AgentNode({
  title = 'Hỗ trợ khách hàng',
  summary = 'Điều phối công cụ, quản lý bước và phê duyệt.',
}: AgentNodeProps) {
  return (
    <NodeCard
      typeLabel="Agent"
      icon="/icons/bot-builder/agent-users.svg"
      iconClassName="bg-cp-accent-soft"
      title={title}
      summary={summary}
    />
  );
}
