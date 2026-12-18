import NodeCard from '../node-card';

type LlmNodeProps = {
  title?: string;
  summary?: string;
};

export default function LlmNode({
  title = 'Soạn câu trả lời',
  summary = 'Chưa cấu hình',
}: LlmNodeProps) {
  return (
    <NodeCard
      typeLabel="LLM"
      icon="/icons/bot-builder/llm-bot.svg"
      iconClassName="bg-cp-brand-soft"
      title={title}
      summary={summary}
    />
  );
}
