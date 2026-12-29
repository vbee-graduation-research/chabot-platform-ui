import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chào mừng đến Chatbot Studio',
  description: 'Bắt đầu tạo chatbot hoặc tiếp tục với các workflow gần đây.',
};

type WelcomePageProps = {
  searchParams: Promise<{ view?: string | string[] }>;
};

const sidebarItems = [
  ['✿', 'Chatbot', true],
  ['◇', 'No-code builder', false],
  ['▤', 'Tri thức & chat thử', false],
  ['◷', 'Phiên bản & phát hành', false],
] as const;

const recentBots = [
  ['Trợ lý chăm sóc khách hàng', 'Workflow · 4 node', 'Đang hoạt động'],
  ['Tư vấn sản phẩm', 'Workflow · 3 node', 'Bản nháp'],
  ['Trợ lý nội bộ', 'Workflow · 4 node', 'Đang hoạt động'],
] as const;

function StudioShell({ children }: { children: React.ReactNode }) {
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

function PageHeading({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="mb-4">
      <h2 className="text-sm font-semibold tracking-[-.01em] sm:text-base">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-1 text-[11px] leading-5 text-cp-muted">{subtitle}</p>
      )}
    </div>
  );
}

function FirstTimeWelcome() {
  return (
    <>
      <section className="grid gap-5 rounded-2xl bg-[#fff3c8] p-5 sm:p-7 lg:grid-cols-[1.55fr_1fr] lg:p-8">
        <div className="flex flex-col items-start justify-center">
          <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#927400]">
            Chào mừng / Workspace
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-[-.04em] sm:text-3xl">
            Tạo chatbot đầu tiên của bạn
          </h1>
          <p className="mt-2 max-w-xl text-xs leading-5 text-[#625b78] sm:text-sm sm:leading-6">
            Thiết kế workflow, kết nối tri thức và kiểm thử trước khi phát hành
            chatbot.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/bot-builder"
              className="rounded-lg bg-[#ffd60a] px-4 py-2.5 text-xs font-semibold text-[#1e164e] hover:bg-[#f1c500]"
            >
              + Tạo chatbot đầu tiên
            </Link>
            <Link
              href="?view=returning"
              className="rounded-lg border border-[#d9c977] bg-white px-4 py-2.5 text-xs font-semibold"
            >
              Xem chatbot mẫu
            </Link>
          </div>
        </div>
        <div className="rounded-xl border border-[#e9d88f] bg-white p-4">
          <p className="text-xs font-semibold">Bắt đầu trong 3 bước</p>
          <ol className="mt-3 space-y-3">
            {[
              ['01', 'Tạo chatbot', 'Chọn mẫu hoặc bắt đầu trống'],
              ['02', 'Thiết kế workflow', 'Kết nối node và tri thức'],
              ['03', 'Phát hành an toàn', 'Kiểm thử trước khi chia sẻ'],
            ].map(([n, title, text]) => (
              <li key={n} className="flex items-start gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#fff9db] text-[10px] font-semibold text-[#927400]">
                  {n}
                </span>
                <div>
                  <p className="text-[11px] font-semibold">{title}</p>
                  <p className="mt-0.5 text-[10px] text-cp-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-6">
        <PageHeading subtitle="Chọn một điểm khởi đầu phù hợp với nhu cầu của bạn.">
          Bắt đầu theo nhu cầu
        </PageHeading>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {[
            [
              '✳',
              'Trợ lý hỏi đáp tài liệu',
              'Dùng kho tri thức để trả lời câu hỏi theo tài liệu của bạn.',
              'Tạo từ mẫu',
            ],
            [
              '◇',
              'Trợ lý tư vấn khách hàng',
              'Hướng dẫn khách hàng khám phá sản phẩm và dịch vụ.',
              'Tạo từ mẫu',
            ],
            [
              '+',
              'Bắt đầu từ workflow trống',
              'Tự thiết kế từng bước trong workflow.',
              'Tạo workflow',
            ],
          ].map(([icon, title, body, action]) => (
            <article
              key={title}
              className="flex min-h-[150px] flex-col rounded-xl border border-cp-border bg-white p-4"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-[#fff9db] text-sm text-[#5b349b]">
                {icon}
              </span>
              <h3 className="mt-3 text-xs font-semibold">{title}</h3>
              <p className="mt-1 text-[10px] leading-4 text-cp-muted">{body}</p>
              <Link
                href="/bot-builder"
                className="mt-auto pt-4 text-[10px] font-semibold text-[#5b349b]"
              >
                {action} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <PageHeading>Bạn sẽ làm gì trong Chatbot Studio?</PageHeading>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            [
              '01',
              'Thiết kế luồng',
              'Kết nối LLM, Agent và các bước hội thoại.',
            ],
            [
              '02',
              'Kiểm tra với dữ liệu thật',
              'Thử nghiệm câu trả lời cùng kho tri thức.',
            ],
            [
              '03',
              'Phát hành an toàn',
              'Kiểm tra workflow và quản lý phiên bản.',
            ],
          ].map(([n, title, body]) => (
            <article
              key={title}
              className="rounded-xl border border-cp-border bg-white p-4"
            >
              <p className="text-[10px] font-semibold text-[#7c5abb]">{n}</p>
              <h3 className="mt-2 text-xs font-semibold">{title}</h3>
              <p className="mt-1 text-[10px] leading-4 text-cp-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-3 md:grid-cols-2">
        <article className="rounded-xl border border-cp-border bg-white p-4">
          <h3 className="text-xs font-semibold">Bắt đầu từ workflow trống?</h3>
          <p className="mt-1 text-[10px] leading-4 text-cp-muted">
            Mở canvas builder để thiết kế workflow đầu tiên.
          </p>
          <Link
            href="/bot-builder"
            className="mt-3 inline-block rounded-md border border-cp-border px-3 py-1.5 text-[10px] font-semibold"
          >
            Mở workflow builder
          </Link>
        </article>
        <article className="rounded-xl border border-cp-border bg-white p-4">
          <h3 className="text-xs font-semibold">Muốn xem workspace mẫu?</h3>
          <p className="mt-1 text-[10px] leading-4 text-cp-muted">
            Xem chatbot gần đây và thao tác thường dùng trong workspace mẫu.
          </p>
          <Link
            href="?view=returning"
            className="mt-3 inline-block rounded-md border border-cp-border px-3 py-1.5 text-[10px] font-semibold"
          >
            Xem workspace mẫu
          </Link>
        </article>
      </section>
    </>
  );
}

function ReturningWelcome() {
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

export default async function WelcomePage({ searchParams }: WelcomePageProps) {
  const params = await searchParams;
  const isReturning = params.view === 'returning';

  return (
    <StudioShell>
      <main>
        {isReturning ? <ReturningWelcome /> : <FirstTimeWelcome />}
        <div className="mt-5 flex justify-center">
          <Link
            href={isReturning ? '/welcome' : '/welcome?view=returning'}
            className="text-[10px] text-cp-muted underline decoration-cp-border-strong underline-offset-4"
          >
            {isReturning
              ? 'Xem trang chào mừng người mới'
              : 'Đã có chatbot? Xem workspace mẫu'}
          </Link>
        </div>
      </main>
    </StudioShell>
  );
}
