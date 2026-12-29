import Link from 'next/link';
import { PageHeading } from './page-heading';

export function FirstTimeWelcome() {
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
