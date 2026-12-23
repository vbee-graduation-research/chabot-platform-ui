import NodeCard from '../node-card';

export default function EndNode({
  title = 'Kết thúc hội thoại',
}: {
  title?: string;
}) {
  return (
    <NodeCard
      typeLabel="Kết thúc"
      icon="/icons/bot-builder/end-chat.svg"
      iconClassName="bg-cp-accent-soft"
      title={title}
      summary="Gửi phản hồi cuối cùng và kết thúc luồng hội thoại."
      hasOutput={false}
    />
  );
}
