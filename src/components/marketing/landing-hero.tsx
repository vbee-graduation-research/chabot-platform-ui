import Link from 'next/link';

function WorkflowPreview() {
  return (
    <div className="rounded-2xl border border-cp-border bg-white p-3 shadow-[0_24px_70px_-44px_rgba(30,22,78,.38)] sm:p-5">
      <div className="flex items-center justify-between border-b border-cp-border pb-3 text-xs">
        <div>
          <span className="font-semibold text-cp-text">Workflow Builder</span>
          <span className="ml-2 text-cp-muted">· Demo</span>
        </div>
        <span className="rounded-full bg-cp-surface-alt px-2.5 py-1 text-cp-muted">
          Bản nháp
        </span>
      </div>
      <p className="py-4 text-sm font-semibold text-cp-text">
        Trợ lý chăm sóc khách hàng
      </p>
      <div className="grid grid-cols-[1fr_auto] gap-3 sm:gap-5">
        <div className="relative space-y-2 border-l border-dashed border-cp-border-strong pl-3 sm:pl-5">
          {[
            ['◈', 'RAG Retrieval', 'Tra cứu kho tri thức'],
            ['✳', 'LLM', 'Tạo câu trả lời'],
            ['◇', 'Agent', 'Chọn công cụ phù hợp'],
          ].map(([icon, name, detail]) => (
            <div
              key={name}
              className={`relative flex items-center gap-2 rounded-xl border p-2.5 sm:gap-3 sm:p-3 ${name === 'Agent' ? 'border-[#d9c4ff] bg-[#f3effb]' : 'border-cp-border bg-[#fafafa]'}`}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-sm text-[#5b349b]">
                {icon}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-cp-text sm:text-sm">
                  {name}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-cp-muted sm:text-xs">
                  {detail}
                </p>
              </div>
              <span className="ml-auto hidden size-2 rounded-full bg-[#7c5abb] sm:block" />
            </div>
          ))}
        </div>
        <div className="flex w-[105px] flex-col rounded-xl border border-cp-border bg-[#fafafa] p-2.5 sm:w-[150px] sm:p-3">
          <p className="text-[10px] font-semibold text-cp-text sm:text-xs">
            Chat thử nghiệm
          </p>
          <p className="mt-3 self-end rounded-lg bg-[#f3effb] px-2 py-1.5 text-[9px] leading-4 text-cp-text sm:text-[11px]">
            Chính sách đổi trả như thế nào?
          </p>
          <p className="mt-2 rounded-lg bg-[#fff3c8] px-2 py-1.5 text-[9px] leading-4 text-cp-text sm:text-[11px]">
            Sản phẩm có thể đổi trong 30 ngày, theo chính sách đổi trả.
          </p>
          <span className="mt-auto pt-3 text-[9px] text-cp-muted">
            Câu trả lời có nguồn
          </span>
        </div>
      </div>
    </div>
  );
}

export function LandingHero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[.93fr_1.07fr] lg:gap-14 lg:py-24">
      <div>
        <p className="text-xs font-bold tracking-[.2em] text-[#7c5abb]">
          AI WORKFLOW PLATFORM
        </p>
        <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-.05em] sm:text-5xl xl:text-[58px]">
          <span className="sm:hidden">Tạo chatbot AI không cần viết code.</span>
          <span className="hidden sm:inline">
            Tạo chatbot AI thông minh. Không cần viết code.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-cp-muted sm:text-lg sm:leading-8">
          Thiết kế luồng bằng kéo thả, kết nối LLM, Agent và kho tri thức RAG.
          Kiểm thử, quản lý phiên bản và phát hành chatbot trên cùng một nền
          tảng.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/welcome"
            className="w-full rounded-lg bg-[#ffd60a] px-5 py-3 text-center text-sm font-semibold text-[#1e164e] shadow-sm hover:bg-[#f1c500] sm:w-auto"
          >
            Bắt đầu xây chatbot
          </Link>
          <a
            href="#features"
            className="w-full rounded-lg border border-cp-border-strong bg-white px-5 py-3 text-center text-sm font-semibold text-cp-text hover:bg-cp-surface-alt sm:w-auto"
          >
            Khám phá tính năng
          </a>
        </div>
        <ul className="mt-8 grid gap-2 text-xs text-cp-muted sm:grid-cols-3 sm:text-sm">
          <li>
            <span className="mr-2 text-[#5b349b]">✓</span>Kéo thả trực quan
          </li>
          <li>
            <span className="mr-2 text-[#5b349b]">✓</span>Kiểm thử trước phát
            hành
          </li>
          <li>
            <span className="mr-2 text-[#5b349b]">✓</span>Kiểm soát phiên bản
          </li>
        </ul>
      </div>
      <WorkflowPreview />
    </section>
  );
}
