import type { Metadata } from 'next';
import BotBuilderScreen from '@/components/bot-builder/bot-builder-screen';

export const metadata: Metadata = {
  title: 'Bot Builder | Chatbot Platform',
  description: 'Không gian xây dựng luồng hội thoại cho chatbot.',
};

export default function BotBuilderPage() {
  return <BotBuilderScreen />;
}
