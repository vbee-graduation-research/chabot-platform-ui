import Link from 'next/link';

export function LandingFooter() {
  return (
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
          <a className="mt-3 block text-xs text-[#d1c9e8]" href="#applications">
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
  );
}
