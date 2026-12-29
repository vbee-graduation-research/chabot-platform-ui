import { SectionTitle } from './section-title';

export function LandingWorkflow() {
  return (
    <>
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
    </>
  );
}
