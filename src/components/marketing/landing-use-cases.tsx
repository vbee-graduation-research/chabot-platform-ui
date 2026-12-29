import { SectionTitle } from './section-title';

export function LandingUseCases() {
  return (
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
  );
}
