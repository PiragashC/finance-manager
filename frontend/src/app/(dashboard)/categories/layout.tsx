import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('Categories');
  return {
    title: t('title'),
  };
}

export default function CategoriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
