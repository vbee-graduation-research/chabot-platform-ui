import NodeCard from '../node-card';

export default function StartNode({
  title = 'Bắt đầu hội thoại',
}: {
  title?: string;
}) {
  return (
    <NodeCard
      typeLabel="Bắt đầu"
      icon="/icons/bot-builder/start-chat.svg"
      iconClassName="bg-cp-accent-soft"
      title={title}
      summary="Điểm bắt đầu của hội thoại"
      hasInput={false}
    />
  );
}
