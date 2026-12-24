import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';

type NodeCardProps = {
  typeLabel: string;
  icon: string | LucideIcon;
  iconClassName: string;
  title: string;
  summary: string;
  hasInput?: boolean;
  hasOutput?: boolean;
};

export default function NodeCard({
  typeLabel,
  icon: Icon,
  iconClassName,
  title,
  summary,
  hasInput = true,
  hasOutput = true,
}: NodeCardProps) {
  return (
    <article
      aria-label={`${typeLabel}: ${title}`}
      className="relative h-[120px] w-[312px] rounded-cp-md text-cp-text shadow-[0_3px_5px_#1e164e14]"
    >
      <div className="flex size-full flex-col justify-center gap-[14px] rounded-cp-md border border-cp-border bg-cp-surface p-cp-4">
        <div className="flex w-full items-center gap-cp-3">
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-cp-sm ${iconClassName}`}
          >
            {typeof Icon === 'string' ? (
              <Image src={Icon} width={20} height={20} alt="" loading="eager" />
            ) : (
              <Icon size={20} aria-hidden="true" />
            )}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-cp-1">
            <p className="text-meta-s text-cp-muted">{typeLabel}</p>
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
      {hasInput && (
        <span
          aria-hidden="true"
          data-port-visual
          className="absolute top-1/2 -left-[7px] size-3.5 -translate-y-1/2 rounded-full border-2 border-cp-border-strong bg-cp-surface"
        />
      )}
      {hasOutput && (
        <Image
          src="/icons/bot-builder/node-output.svg"
          data-port-visual
          width={14}
          height={14}
          alt=""
          loading="eager"
          className="absolute top-1/2 -right-[7px] -translate-y-1/2"
        />
      )}
    </article>
  );
}
