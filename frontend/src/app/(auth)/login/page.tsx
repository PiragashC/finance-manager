import React from 'react';
import { CommonContainer, CommonPaper } from '../../../components/common';
import LoginForm from './LoginForm';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('Common');
  return {
    title: t('login'),
  };
}

export default function LoginPage() {
  return (
    <CommonContainer component="main" maxWidth="xs" sx={{ height: '100vh', display: 'flex', alignItems: 'center' }}>
      <CommonPaper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 4 }}>
        <LoginForm />
      </CommonPaper>
    </CommonContainer>
  );
}
