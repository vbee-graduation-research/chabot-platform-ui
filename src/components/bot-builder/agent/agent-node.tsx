import Image from 'next/image';

type AgentNodeProps = {
  title?: string;
  summary?: string;
};

export default function AgentNode({
  title = 'Hỗ trợ khách hàng',
  summary = 'Điều phối công cụ, quản lý bước và phê duyệt.',
}: AgentNodeProps) {
  return (
    <article
      aria-label={`Agent: ${title}`}
      className="flex min-h-[107px] w-[340px] max-w-full flex-col gap-cp-3 rounded-cp-md border border-cp-border bg-cp-surface p-cp-4 text-cp-text"
    >
      <div className="flex items-center gap-cp-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-cp-sm bg-cp-accent-soft">
          <Image
            src="/icons/bot-builder/agent-users.svg"
            width={20}
            height={20}
            alt=""
            loading="eager"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-cp-1">
          <p className="text-meta-s text-cp-muted">Agent</p>
          <h3 className="truncate text-label-m" title={title}>
            {title}
          </h3>
        </div>
        <Image
          src="/icons/bot-builder/node-chevron.svg"
          width={18}
          height={18}
          alt=""
          loading="eager"
          className="shrink-0"
        />
      </div>
      <p className="truncate text-body-s text-cp-muted" title={summary}>
        {summary}
      </p>
    </article>
  );
}
