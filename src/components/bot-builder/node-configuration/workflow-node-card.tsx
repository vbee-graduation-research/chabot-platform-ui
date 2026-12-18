import { ChevronRight } from 'lucide-react';
import type { NodeDefinition } from '@/types/node-configuration';

export default function WorkflowNodeCard({
  definition,
  name,
  configured,
  selected = false,
}: {
  definition: NodeDefinition;
  name: string;
  configured: boolean;
  selected?: boolean;
}) {
  const NodeIcon = definition.icon;

  return (
    <article
      className={`flex h-full w-full flex-col gap-cp-3 rounded-cp-md border-2 bg-cp-surface p-cp-4 text-left ${selected ? 'border-cp-accent shadow-sm' : 'border-cp-border'}`}
    >
      <div className="flex w-full items-center gap-cp-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-cp-sm bg-cp-accent-soft">
          <NodeIcon size={20} aria-hidden="true" className="text-cp-accent" />
        </span>
        <div className="min-w-0 flex-1 space-y-cp-1">
          <p className="text-meta-s text-cp-muted">{definition.title}</p>
          <h3 className="truncate text-label-m">{name}</h3>
        </div>
        <ChevronRight
          size={18}
          aria-hidden="true"
          className="shrink-0 text-cp-muted"
        />
      </div>
      <p className="text-body-s text-cp-muted">
        {configured ? 'Đã cấu hình' : 'Chưa cấu hình'}
      </p>
    </article>
  );
}
