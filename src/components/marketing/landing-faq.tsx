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

export function LandingFaq() {
  return (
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
  );
}
