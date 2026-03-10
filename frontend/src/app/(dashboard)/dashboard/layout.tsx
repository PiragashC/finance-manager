import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('Dashboard');
  return {
    title: t('title'),
  };
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
