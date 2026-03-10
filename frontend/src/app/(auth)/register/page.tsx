import React from 'react';
import { CommonContainer, CommonPaper } from '../../../components/common';
import RegisterForm from './RegisterForm';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('Common');
  return {
    title: t('register'),
  };
}

export default function RegisterPage() {
  return (
    <CommonContainer component="main" maxWidth="xs" sx={{ height: '100vh', display: 'flex', alignItems: 'center' }}>
      <CommonPaper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 4 }}>
        <RegisterForm />
      </CommonPaper>
    </CommonContainer>
  );
}
