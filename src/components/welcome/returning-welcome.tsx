import Link from 'next/link';
import { PageHeading } from './page-heading';

const recentBots = [
  ['Trợ lý chăm sóc khách hàng', 'Workflow · 4 node', 'Đang hoạt động'],
  ['Tư vấn sản phẩm', 'Workflow · 3 node', 'Bản nháp'],
  ['Trợ lý nội bộ', 'Workflow · 4 node', 'Đang hoạt động'],
] as const;

export function ReturningWelcome() {
  return (
    <>
      <section className="grid gap-4 rounded-2xl bg-[#fff3c8] p-5 sm:p-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#927400]">
            Trang chủ / Workspace
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-[-.04em] sm:text-3xl">
            Chào mừng trở lại!
          </h1>
          <p className="mt-2 text-xs leading-5 text-[#625b78]">
            Tiếp tục workflow bạn đang làm hoặc tạo chatbot mới.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/bot-builder"
              className="w-full rounded-lg bg-[#ffd60a] px-4 py-2.5 text-center text-xs font-semibold text-[#1e164e] sm:w-auto"
            >
              + Tạo chatbot
            </Link>
            <Link
              href="/bot-builder"
              className="w-full rounded-lg border border-[#d9c977] bg-white px-4 py-2.5 text-center text-xs font-semibold sm:w-auto"
            >
              <span className="sm:hidden">Mở bản nháp gần đây</span>
              <span className="hidden sm:inline">Xem chatbot</span>
            </Link>
          </div>
        </div>
        <div className="hidden rounded-xl border border-[#e9d88f] bg-white p-4 lg:block">
          <p className="text-[10px] font-semibold text-cp-muted">
            TIẾP TỤC CÔNG VIỆC
          </p>
          <p className="mt-2 text-xs font-semibold">
            Trợ lý chăm sóc khách hàng
          </p>
          <p className="mt-1 text-[10px] text-cp-muted">
            Cập nhật gần đây · Workflow đang hoạt động
          </p>
          <Link
            href="/bot-builder"
            className="mt-3 inline-block rounded-md border border-cp-border px-3 py-1.5 text-[10px] font-semibold"
          >
            Mở bản nháp →
          </Link>
        </div>
      </section>

      <section
        aria-label="Tổng quan chatbot"
        className="mt-4 grid grid-cols-2 gap-2 sm:gap-3"
      >
        {[
          ['01', 'Chatbot đang hoạt động'],
          ['02', 'Bản nháp cần kiểm tra'],
          ['03', 'Nguồn tri thức đang dùng'],
        ].map(([number, label]) => (
          <article
            key={label}
            className={`rounded-xl border border-cp-border bg-white p-3 sm:p-4 ${number === '03' ? 'hidden md:block' : ''}`}
          >
            <p className="text-xl font-semibold tracking-[-.04em] sm:text-2xl">
              {number}
            </p>
            <p className="mt-1 text-[9px] leading-4 text-cp-muted sm:text-[11px]">
              {label}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="mb-3 flex items-end justify-between">
            <PageHeading>Chatbot gần đây</PageHeading>
            <Link
              href="/bot-builder"
              className="mb-4 text-[10px] font-semibold text-[#7c5abb]"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="space-y-2">
            {recentBots.map(([title, description, status]) => (
              <article
                key={title}
                className={`flex items-center gap-3 rounded-xl border border-cp-border bg-white p-3 ${title === 'Trợ lý nội bộ' ? 'hidden md:flex' : ''}`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#fff9db] text-[#5b349b]">
                  ✳
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[11px] font-semibold">
                    {title}
                  </h3>
                  <p className="mt-1 text-[9px] text-cp-muted">{description}</p>
                </div>
                <span className="hidden rounded-full bg-[#e8f4eb] px-2 py-1 text-[9px] text-[#28653d] sm:block">
                  {status}
                </span>
                <Link
                  href="/bot-builder"
                  className="rounded-md border border-cp-border px-2 py-1.5 text-[9px] font-semibold"
                >
                  Mở
                </Link>
              </article>
            ))}
          </div>
        </div>
        <div>
          <PageHeading>Bắt đầu nhanh</PageHeading>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['Tạo chatbot mới', '/bot-builder'],
              ['Tạo workflow', '/bot-builder'],
              ['Thêm tri thức', '/bot-builder'],
              ['Phát hành bot', '/bot-builder'],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="rounded-xl border border-cp-border bg-white p-3 text-[10px] font-medium hover:border-[#bea4ed]"
              >
                {label}
                <span className="float-right text-[#7c5abb]">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-3 md:grid-cols-[1.2fr_1fr]">
        <article className="hidden rounded-xl border border-cp-border bg-white p-4 md:block">
          <PageHeading>Hoạt động gần đây</PageHeading>
          <ul className="space-y-3 text-[10px] text-cp-muted">
            <li>
              <span className="mr-2 text-[#7c5abb]">●</span>Trợ lý chăm sóc
              khách hàng · Đã cập nhật workflow
            </li>
            <li>
              <span className="mr-2 text-[#7c5abb]">●</span>Tư vấn sản phẩm · Đã
              tạo bản nháp mới
            </li>
            <li>
              <span className="mr-2 text-[#7c5abb]">●</span>Trợ lý nội bộ · Đã
              thêm tri thức
            </li>
          </ul>
        </article>
        <article className="rounded-xl border border-cp-border bg-white p-4">
          <PageHeading>Gợi ý cho bạn</PageHeading>
          <p className="text-[10px] leading-4 text-cp-muted">
            Kiểm tra workflow cùng dữ liệu thử nghiệm trước khi phát hành phiên
            bản tiếp theo.
          </p>
          <Link
            href="/bot-builder"
            className="mt-3 inline-block rounded-md border border-cp-border px-3 py-1.5 text-[10px] font-semibold"
          >
            Khám phá RAG
          </Link>
        </article>
      </section>
    </>
  );
}
