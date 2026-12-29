import Link from 'next/link';

const features = [
  [
    '01',
    'No-code Workflow Builder',
    'Kết nối từng bước hội thoại bằng canvas kéo thả trực quan.',
  ],
  [
    '02',
    'LLM Node',
    'Điều khiển prompt, mô hình và cách chatbot tạo câu trả lời.',
  ],
  [
    '03',
    'Agent & Tool Calling',
    'Cho phép AI lựa chọn công cụ phù hợp với từng yêu cầu.',
  ],
  [
    '04',
    'RAG Ingestion & Retrieval',
    'Đưa tài liệu vào tri thức và truy xuất nguồn liên quan.',
  ],
  [
    '05',
    'Kiểm thử và quan sát',
    'Thử nghiệm hội thoại trước khi phát hành workflow.',
  ],
  [
    '06',
    'Quản lý vòng đời',
    'Theo dõi bản nháp, phiên bản và trạng thái phát hành.',
  ],
];

const questions = [
  [
    'Tôi có cần biết lập trình để tạo chatbot không?',
    'Không. Bạn có thể thiết kế luồng hội thoại trực quan bằng các node và cấu hình từng bước trong Chatbot Studio.',
  ],
  [
    'LLM và Agent khác nhau thế nào?',
    'LLM tạo câu trả lời dựa trên hướng dẫn và ngữ cảnh. Agent có thể chọn công cụ để hoàn thành một yêu cầu nhiều bước.',
  ],
  [
    'RAG giúp chatbot trả lời chính xác hơn như thế nào?',
    'RAG truy xuất những đoạn tài liệu liên quan để đưa vào ngữ cảnh trước khi chatbot trả lời.',
  ],
  [
    'Chỉnh sửa bản nháp có ảnh hưởng bot đang chạy không?',
    'Workflow có trạng thái và phiên bản riêng để bạn kiểm tra thay đổi trước khi phát hành.',
  ],
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-cp-muted">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.035em] text-cp-text sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-cp-muted">{description}</p>
      )}
    </div>
  );
}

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

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-[#fafafa] text-cp-text">
      <header className="sticky top-0 z-20 border-b border-cp-border/70 bg-[#fafafa]/95 backdrop-blur">
        <nav
          aria-label="Điều hướng chính"
          className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <Link
            href="/"
            className="shrink-0 text-sm font-bold tracking-[-.02em] sm:text-base"
          >
            Chatbot Studio{' '}
            <span className="font-normal text-cp-muted">/ Nền tảng AI</span>
          </Link>
          <div className="hidden items-center gap-6 text-sm text-cp-muted lg:flex">
            <a href="#features" className="hover:text-cp-text">
              Tính năng
            </a>
            <a href="#how-it-works" className="hover:text-cp-text">
              Cách hoạt động
            </a>
            <a href="#applications" className="hover:text-cp-text">
              Ứng dụng
            </a>
            <a href="#faq" className="hover:text-cp-text">
              Câu hỏi thường gặp
            </a>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link
              className="hidden font-medium text-cp-muted hover:text-cp-text sm:block"
              href="/welcome?view=returning"
            >
              Đăng nhập
            </Link>
            <Link
              className="rounded-lg bg-[#ffd60a] px-3 py-2 font-semibold text-[#1e164e] shadow-sm hover:bg-[#f1c500] sm:px-4"
              href="/welcome"
            >
              Bắt đầu ngay
            </Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[.93fr_1.07fr] lg:gap-14 lg:py-24">
        <div>
          <p className="text-xs font-bold tracking-[.2em] text-[#7c5abb]">
            AI WORKFLOW PLATFORM
          </p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-.05em] sm:text-5xl xl:text-[58px]">
            <span className="sm:hidden">
              Tạo chatbot AI không cần viết code.
            </span>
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

      <section
        aria-label="Giá trị nền tảng"
        className="border-y border-cp-border bg-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-5 text-xs font-semibold text-cp-muted sm:grid-cols-4 sm:px-8 sm:py-6 sm:text-sm">
          {[
            'Thiết kế trực quan',
            'Kết nối AI & tri thức',
            'Kiểm thử có kiểm soát',
            'Phát hành & cải tiến',
          ].map((item) => (
            <p key={item} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#ffd60a]" />
              {item}
            </p>
          ))}
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"
      >
        <SectionTitle
          eyebrow="Một nền tảng, trọn workflow"
          title="Mọi công cụ bạn cần để xây dựng trợ lý AI."
          description="Từ cấu hình mô hình đến kiểm thử và phát hành, mỗi bước được kết nối trong cùng một workflow."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([number, title, detail]) => (
            <article
              key={title}
              className="rounded-2xl border border-cp-border bg-white p-5 sm:p-6"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-[#fff3c8] text-xs font-semibold text-[#5b349b]">
                {number}
              </span>
              <h3 className="mt-5 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-cp-muted">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-24 hidden border-y border-cp-border bg-white md:block"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cp-muted">
              Cách hoạt động
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-4xl">
              Từ câu hỏi đến câu trả lời có cơ sở.
            </h2>
            <div className="mt-7 space-y-5">
              {[
                [
                  '01',
                  'Chuẩn bị tri thức',
                  'Kết nối kho tài liệu làm nguồn tham chiếu.',
                ],
                [
                  '02',
                  'Tra cứu & trả lời',
                  'Tìm ngữ cảnh phù hợp rồi tạo câu trả lời.',
                ],
                [
                  '03',
                  'Thực thi có kiểm soát',
                  'Kiểm thử workflow trước khi phát hành.',
                ],
              ].map(([n, title, body]) => (
                <div key={n} className="flex gap-4">
                  <span className="text-xs font-semibold text-[#7c5abb]">
                    {n}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-cp-muted">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#f6f6f8] p-4 sm:p-6">
            <p className="mb-5 max-w-sm rounded-xl border border-cp-border bg-white px-4 py-3 text-sm">
              Chính sách đổi trả sản phẩm?
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {[
                ['RAG Retrieval', 'Tìm tài liệu'],
                ['LLM', 'Tạo câu trả lời'],
                ['Agent', 'Chọn hành động'],
              ].map(([title, detail]) => (
                <div
                  key={title}
                  className="rounded-xl border border-[#d9c4ff] bg-[#f3effb] p-3"
                >
                  <p className="text-xs font-semibold">{title}</p>
                  <p className="mt-1 text-[11px] text-cp-muted">{detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-xl bg-[#fff3c8] px-4 py-3 text-sm leading-6">
              Sản phẩm có thể đổi trong 30 ngày theo chính sách đổi trả.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionTitle
          eyebrow="Bắt đầu thật nhanh"
          title={
            <>
              <span className="md:hidden">Chỉ ba bước để bắt đầu.</span>
              <span className="hidden md:inline">
                Tạo chatbot chỉ trong ba bước.
              </span>
            </>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [
              '01',
              'Thiết kế',
              'Kết nối node và định hình trải nghiệm hội thoại.',
            ],
            ['02', 'Kiểm thử', 'Thử các câu hỏi và tinh chỉnh workflow.'],
            ['03', 'Phát hành', 'Sẵn sàng đưa trợ lý AI vào quy trình.'],
          ].map(([number, title, body]) => (
            <article
              key={title}
              className="rounded-2xl border border-cp-border bg-white p-6"
            >
              <p className="text-xs font-semibold text-[#7c5abb]">
                BƯỚC {number}
              </p>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-cp-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="applications"
        className="scroll-mt-24 border-y border-cp-border bg-white"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionTitle
            eyebrow="Ứng dụng"
            title="Linh hoạt theo quy trình của từng đội ngũ."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                'Trả lời khách hàng',
                'Hỗ trợ khách hàng với câu trả lời dựa trên chính sách và tài liệu.',
              ],
              [
                'Tra cứu tài liệu',
                'Giúp đội ngũ tìm thông tin trong kho tri thức nội bộ.',
              ],
              [
                'Thực thi tác vụ',
                'Kết nối Agent với công cụ theo workflow đã thiết kế.',
              ],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl bg-[#f6f6f8] p-6">
                <div className="mb-5 grid size-10 place-items-center rounded-xl bg-[#fff3c8] text-[#5b349b]">
                  ✳
                </div>
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-cp-muted">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-24 mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[.8fr_1.2fr]"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-cp-muted">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-4xl">
            Những điều bạn muốn biết trước khi bắt đầu.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-cp-muted">
            Tìm hiểu cách xây dựng và quản lý chatbot trong Chatbot Studio.
          </p>
        </div>
        <div className="divide-y divide-cp-border border-y border-cp-border">
          {questions.map(([question, answer], index) => (
            <details
              key={question}
              open={index === 0}
              className={`group py-4 ${index > 2 ? 'hidden sm:block' : ''}`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="text-lg font-normal text-cp-muted group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-xl pt-3 text-sm leading-6 text-cp-muted">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#fff3c8] px-6 py-10 text-center sm:px-12 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#5b349b]">
            Chatbot Studio
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-4xl">
            Biến ý tưởng thành chatbot có thể kiểm thử.
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/welcome"
              className="rounded-lg bg-[#ffd60a] px-5 py-3 text-sm font-semibold text-[#1e164e] hover:bg-[#f1c500]"
            >
              Bắt đầu ngay
            </Link>
            <Link
              href="/welcome?view=returning"
              className="rounded-lg border border-[#d8c980] bg-white px-5 py-3 text-sm font-semibold"
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#211a40] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-semibold">
              Chatbot Studio
            </Link>
            <p className="mt-2 max-w-xs text-xs leading-5 text-[#d1c9e8]">
              Nền tảng AI no-code để thiết kế, kiểm thử và phát hành chatbot.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold">Sản phẩm</p>
            <a className="mt-3 block text-xs text-[#d1c9e8]" href="#features">
              Tính năng
            </a>
            <a
              className="mt-2 hidden text-xs text-[#d1c9e8] md:block"
              href="#how-it-works"
            >
              Cách hoạt động
            </a>
            <a
              className="mt-2 block text-xs text-[#d1c9e8] md:hidden"
              href="#features"
            >
              Tính năng
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold">Khám phá</p>
            <a
              className="mt-3 block text-xs text-[#d1c9e8]"
              href="#applications"
            >
              Ứng dụng
            </a>
            <a className="mt-2 block text-xs text-[#d1c9e8]" href="#faq">
              Câu hỏi thường gặp
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold">Tài khoản</p>
            <Link
              className="mt-3 block text-xs text-[#d1c9e8]"
              href="/welcome?view=returning"
            >
              Đăng nhập
            </Link>
            <Link className="mt-2 block text-xs text-[#d1c9e8]" href="/welcome">
              Bắt đầu ngay
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
