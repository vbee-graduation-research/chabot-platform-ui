import Link from 'next/link';

export function LandingCta() {
  return (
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
  );
}
