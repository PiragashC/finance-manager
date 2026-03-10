import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('Transactions');
  return {
    title: t('title'),
  };
}

export default function TransactionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
