import Image from 'next/image';

type LlmNodeProps = {
  title?: string;
  summary?: string;
};

export default function LlmNode({
  title = 'Soạn câu trả lời',
  summary = 'Chưa cấu hình',
}: LlmNodeProps) {
  return (
    <article
      aria-label={`LLM: ${title}`}
      className="relative h-[120px] w-[312px] rounded-cp-md text-cp-text shadow-[0_3px_5px_#1e164e14]"
    >
      <div className="flex size-full flex-col justify-center gap-[14px] rounded-cp-md border border-cp-border bg-cp-surface p-cp-4">
        <div className="flex w-full items-center gap-cp-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-cp-sm bg-cp-brand-soft">
            <Image
              src="/icons/bot-builder/llm-bot.svg"
              width={20}
              height={20}
              alt=""
              loading="eager"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-cp-1">
            <p className="text-meta-s text-cp-muted">LLM</p>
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
      </div>
      {/* Visual ports only; connection behavior belongs to a separate increment. */}
      <Image
        src="/icons/bot-builder/node-input.svg"
        width={14}
        height={14}
        alt="Cổng vào"
        loading="eager"
        className="absolute -top-[7px] left-1/2 -translate-x-1/2"
      />
      <Image
        src="/icons/bot-builder/node-output.svg"
        width={14}
        height={14}
        alt="Cổng ra"
        loading="eager"
        className="absolute top-1/2 -right-[7px] -translate-y-1/2"
      />
    </article>
  );
}
