import NodeCard from '../node-card';

export default function HttpRequestNode({
  title = 'Gọi API',
}: {
  title?: string;
}) {
  return (
    <NodeCard
      typeLabel="HTTP Request"
      icon="/icons/bot-builder/http-request.svg"
      iconClassName="bg-cp-accent-soft"
      title={title}
      summary="Gửi yêu cầu đến API bên ngoài."
    />
  );
}
