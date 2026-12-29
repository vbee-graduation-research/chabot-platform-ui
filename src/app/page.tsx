import type { Metadata } from 'next';
import LandingPage from '@/components/marketing/landing-page';

export const metadata: Metadata = {
  title: 'Chatbot Studio | Nền tảng AI no-code',
  description:
    'Thiết kế, kiểm thử và phát hành chatbot AI bằng workflow kéo thả trực quan.',
};

export default function HomePage() {
  return <LandingPage />;
}
