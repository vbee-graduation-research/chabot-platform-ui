import Link from 'next/link';

const sidebarItems = [
  ['✿', 'Chatbot', true],
  ['◇', 'No-code builder', false],
  ['▤', 'Tri thức & chat thử', false],
  ['◷', 'Phiên bản & phát hành', false],
] as const;

export function StudioShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#f8f8f8] text-cp-text">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-[224px] flex-col border-r border-cp-border bg-white px-4 py-5 md:flex">
        <Link href="/" className="text-sm font-bold tracking-[-.02em]">
          ✳ <span className="ml-1">Chatbot Studio</span>
        </Link>
        <p className="mt-8 px-2 text-[10px] font-semibold uppercase tracking-[.12em] text-cp-muted">
          Workspace
        </p>
        <div className="mt-2 rounded-lg border border-cp-border bg-[#fafafa] px-3 py-2 text-xs font-medium">
          Đội sản phẩm <span className="float-right text-cp-muted">⌄</span>
        </div>
        <nav aria-label="Workspace" className="mt-5 space-y-1">
          {sidebarItems.map(([icon, label, active]) => (
            <Link
              key={label}
              href={label === 'No-code builder' ? '/bot-builder' : '/welcome'}
              className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium ${active ? 'bg-[#f3effb] text-[#5b349b]' : 'text-cp-muted hover:bg-[#f8f8f8] hover:text-cp-text'}`}
            >
              <span className="w-4 text-center">{icon}</span>
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto rounded-xl bg-[#fff3c8] p-3 text-[10px] leading-4 text-[#5b349b]">
          Tự ý tưởng đến workflow hoàn thiện. Bắt đầu bằng một chatbot mới.
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-cp-border pt-3">
          <span className="grid size-8 place-items-center rounded-full bg-[#f3effb] text-xs font-semibold text-[#5b349b]">
            ĐP
          </span>
          <div>
            <p className="text-[11px] font-semibold">Đội sản phẩm</p>
            <p className="text-[10px] text-cp-muted">Workspace Owner</p>
          </div>
        </div>
      </aside>
      <div className="md:pl-[224px]">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-cp-border bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-[11px] text-cp-muted">
            <Link href="/welcome" className="font-medium text-cp-text">
              Chatbot Studio
            </Link>
            <span>/</span>
            <span className="truncate">Trang chủ</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/bot-builder"
              className="hidden rounded-md border border-cp-border px-3 py-1.5 text-[11px] font-medium sm:block"
            >
              Môi trường thử nghiệm
            </Link>
            <span className="grid size-7 place-items-center rounded-full bg-[#f3effb] text-[10px] font-semibold text-[#5b349b]">
              ĐP
            </span>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7">
          {children}
        </div>
      </div>
    </div>
  );
}
