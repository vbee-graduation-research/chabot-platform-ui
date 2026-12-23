'use client';

import { GripVertical } from 'lucide-react';
import { useState } from 'react';
import type { NodeType } from '@/types/node-configuration';
import { NODE_DRAG_TYPE } from '@/utils/flow-graph';
import NodeLibraryItem from './node-library-item';

const nodeGroups = [
  { name: 'Hội thoại', nodes: ['Bắt đầu', 'Gửi tin nhắn', 'Kết thúc'] },
  {
    name: 'AI & Tri thức',
    nodes: ['LLM', 'AI Agent', 'RAG Retrieval', 'Memory'],
  },
  {
    name: 'Xử lý & Kiểm duyệt',
    nodes: [
      'Input Guardrail',
      'Data Transform',
      'Human Approval',
      'UX Review',
      'Chuyển nhân viên',
    ],
  },
];

const configurableNodeTypes: Record<string, NodeType | undefined> = {
  'Human Approval': 'human-approval',
  Memory: 'memory',
  'Data Transform': 'data-transform',
};

export default function NodeLibrary({
  onAdd,
}: {
  onAdd: (type: NodeType) => void;
}) {
  const [search, setSearch] = useState('');
  return (
    <aside
      aria-labelledby="node-library-heading"
      className="max-h-[280px] overflow-y-auto border-b border-cp-border bg-cp-surface p-cp-5 md:max-h-none md:border-r md:border-b-0"
    >
      <h2 id="node-library-heading" className="mb-cp-5 text-label-l">
        Thư viện node
      </h2>
      <input
        type="search"
        aria-label="Tìm node"
        placeholder="Tìm node"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="h-10 w-full rounded-cp-sm border border-cp-border bg-cp-surface px-cp-3 text-body-s placeholder:text-cp-subtle"
      />
      <p className="mt-cp-2 text-meta-s text-cp-subtle">
        Kéo node vào canvas để thêm bước.
      </p>
      <div className="mt-cp-4 divide-y divide-cp-border">
        {nodeGroups.map((group) => {
          const names = group.nodes.filter((name) =>
            name.toLowerCase().includes(search.trim().toLowerCase()),
          );
          if (!names.length) return null;
          return (
            <section key={group.name} className="py-cp-3">
              <h3 className="mb-cp-2 text-label-m text-cp-muted">
                {group.name}
              </h3>
              <ul className="space-y-cp-1">
                {names.map((name) => {
                  const type = configurableNodeTypes[name];
                  return (
                    <li key={name}>
                      {!type ? (
                        <NodeLibraryItem name={name} />
                      ) : (
                        <button
                          type="button"
                          disabled={!type}
                          draggable={!!type}
                          onDragStart={(event) => {
                            if (type) {
                              event.dataTransfer.setData(NODE_DRAG_TYPE, type);
                              event.dataTransfer.effectAllowed = 'copy';
                            }
                          }}
                          onClick={(event) => {
                            if (type && event.detail === 0) onAdd(type);
                          }}
                          className="flex min-h-10 w-full cursor-grab items-center gap-cp-2 rounded-cp-sm px-cp-3 text-left text-body-s text-cp-text enabled:hover:bg-cp-accent-soft enabled:active:cursor-grabbing disabled:cursor-not-allowed disabled:text-cp-muted"
                        >
                          {type && (
                            <GripVertical
                              size={14}
                              className="shrink-0 text-cp-subtle"
                              aria-hidden="true"
                            />
                          )}
                          {name}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </aside>
  );
}
