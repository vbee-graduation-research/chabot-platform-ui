import { SectionTitle } from './section-title';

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

export function LandingFeatures() {
  return (
    <>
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
    </>
  );
}
