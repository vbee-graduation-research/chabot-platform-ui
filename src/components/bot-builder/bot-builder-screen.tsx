'use client';

import { useState } from 'react';
import FlowCanvas from './flow-canvas';
import NodeLibraryItem from './node-library-item';

// Only kinds in NODE_REGISTRY support drop-to-create; the rest are placeholders.
const nodeGroups = [
  { name: 'Hội thoại', nodes: ['Bắt đầu', 'Gửi tin nhắn', 'Kết thúc'] },
  {
    name: 'AI & Tri thức',
    nodes: ['LLM', 'AI Agent', 'RAG Retrieval', 'Memory'],
  },
  { name: 'Tích hợp', nodes: ['HTTP Request'] },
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

export default function BotBuilderScreen() {
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  return (
    <main className="flex min-h-dvh flex-col bg-cp-surface text-cp-text md:h-dvh">
      <header className="flex flex-wrap items-center gap-cp-3 border-b border-cp-border bg-cp-surface px-cp-6 py-cp-3">
        <h1 className="text-label-l">Bot chưa đặt tên</h1>
        <span className="rounded-cp-sm border border-cp-border bg-cp-surface-alt px-cp-2 py-cp-1 text-meta-s text-cp-muted">
          Bản nháp
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-cp-3">
          {/* TODO: Enable these actions when flow execution and persistence are implemented. */}
          <button
            type="button"
            disabled
            className="h-11 cursor-not-allowed rounded-cp-sm border border-cp-border-strong px-cp-4 text-label-m text-cp-muted opacity-60"
          >
            Chạy thử
          </button>
          <button
            type="button"
            disabled
            className="h-11 cursor-not-allowed rounded-cp-sm border border-cp-brand-border bg-cp-brand px-cp-4 text-label-m text-cp-on-brand opacity-60"
          >
            Lưu bản nháp
          </button>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[276px_minmax(0,1fr)]">
        <aside
          aria-labelledby="node-library-heading"
          tabIndex={0}
          className="max-h-[280px] overflow-y-auto border-b border-cp-border p-cp-5 md:max-h-none md:border-r md:border-b-0"
        >
          <h2 id="node-library-heading" className="mb-cp-5 text-label-l">
            Thư viện node
          </h2>
          <label className="block">
            <span className="sr-only">Tìm node</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Tìm node"
              className="h-10 w-full rounded-cp-sm border border-cp-border bg-cp-surface px-cp-3 text-body-s placeholder:text-cp-subtle"
            />
          </label>
          <p className="mt-cp-2 text-meta-s text-cp-subtle">
            Kéo node vào canvas để thêm bước.
          </p>
          <div className="mt-cp-4 divide-y divide-cp-border">
            {nodeGroups.map((group) => {
              const names = group.nodes.filter((name) =>
                name.toLowerCase().includes(query),
              );
              if (!names.length) return null;
              return (
                <section key={group.name} className="py-cp-3">
                  <h3 className="mb-cp-2 text-label-m text-cp-muted">
                    {group.name}
                  </h3>
                  <ul className="space-y-cp-1">
                    {names.map((name) => (
                      <li key={name}>
                        <NodeLibraryItem name={name} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </aside>
        <FlowCanvas />
      </div>
    </main>
  );
}
