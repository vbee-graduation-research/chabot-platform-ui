import type { Metadata } from 'next';
import Link from 'next/link';
import { FirstTimeWelcome } from '@/components/welcome/first-time-welcome';
import { ReturningWelcome } from '@/components/welcome/returning-welcome';
import { StudioShell } from '@/components/welcome/studio-shell';

export const metadata: Metadata = {
  title: 'Chào mừng đến Chatbot Studio',
  description: 'Bắt đầu tạo chatbot hoặc tiếp tục với các workflow gần đây.',
};

type WelcomePageProps = {
  searchParams: Promise<{ view?: string | string[] }>;
};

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
