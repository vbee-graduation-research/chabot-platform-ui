import Link from 'next/link';

export function LandingHeader() {
  return (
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
  );
}
