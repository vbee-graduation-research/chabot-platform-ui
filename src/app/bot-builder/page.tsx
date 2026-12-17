import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Bot Builder | Chatbot Platform',
  description: 'Không gian xây dựng luồng hội thoại cho chatbot.',
};

// Static library labels; node creation and configuration belong to the next increment.
const nodeGroups = [
  { name: 'Hội thoại', nodes: ['Bắt đầu', 'Gửi tin nhắn', 'Kết thúc'] },
  {
    name: 'AI & Tri thức',
    nodes: ['LLM', 'AI Agent', 'RAG Retrieval', 'Memory'],
  },
  {
    name: 'Xử lý & Kiểm duyệt',
    nodes: [
      'Data Transform',
      'Human Approval',
      'UX Review',
      'Chuyển nhân viên',
    ],
  },
];

export default function BotBuilderPage() {
  return (
    <main className={styles.builder}>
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

      <div className={styles.workspace}>
        <aside
          aria-labelledby="node-library-heading"
          tabIndex={0}
          className={styles.library}
        >
          <h2 id="node-library-heading" className="mb-cp-5 text-label-l">
            Thư viện node
          </h2>
          <label className="block">
            <span className="sr-only">Tìm node</span>
            <input
              type="search"
              disabled
              placeholder="Tìm node"
              className="h-10 w-full cursor-not-allowed rounded-cp-sm border border-cp-border bg-cp-surface px-cp-3 text-body-s placeholder:text-cp-subtle"
            />
          </label>
          <div className="mt-cp-4 divide-y divide-cp-border">
            {nodeGroups.map((group) => (
              <section key={group.name} className="py-cp-3">
                <h3 className="mb-cp-2 text-label-m text-cp-muted">
                  {group.name}
                </h3>
                <ul className="space-y-cp-1">
                  {group.nodes.map((name) => (
                    <li key={name}>
                      <button
                        type="button"
                        disabled
                        className="min-h-10 w-full cursor-not-allowed rounded-cp-sm px-cp-3 text-left text-body-s text-cp-muted"
                      >
                        {name}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </aside>

        <section aria-labelledby="flow-heading" className={styles.canvas}>
          <div className="flex flex-wrap items-center gap-cp-3">
            <h2 id="flow-heading" className="text-label-m">
              Luồng chính
            </h2>
            <span className="text-meta-s text-cp-muted">0 bước</span>
          </div>
          {/* TODO: Mount the interactive flow canvas here when node editing is implemented. */}
          <div className="flex min-h-80 flex-1 items-center justify-center py-cp-8"></div>
          <div className="flex w-fit items-center gap-cp-4 rounded-cp-sm border border-cp-border bg-cp-surface px-cp-3 py-cp-2">
            <button
              type="button"
              disabled
              aria-label="Thu nhỏ"
              className="size-8 cursor-not-allowed text-cp-subtle"
            >
              −
            </button>
            <span className="text-meta-s">100%</span>
            <button
              type="button"
              disabled
              aria-label="Phóng to"
              className="size-8 cursor-not-allowed text-cp-subtle"
            >
              +
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
