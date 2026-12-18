import NodeCard from '../node-card';

type GuardrailNodeProps = {
  title?: string;
};

export default function GuardrailNode({
  title = 'Kiểm tra đầu vào',
}: GuardrailNodeProps) {
  return (
    <NodeCard
      typeLabel="Bảo vệ"
      icon="/icons/bot-builder/shield.svg"
      iconClassName="bg-cp-accent-soft"
      title={title}
      summary="Kiểm tra tin nhắn đầu vào trước khi chuyển cho các bước xử lý."
    />
  );
}
