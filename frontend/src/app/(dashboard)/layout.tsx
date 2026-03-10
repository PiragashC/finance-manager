"use client";

import React from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuth } from '../../contexts/AuthContext';
import { CommonLoader } from '../../components/common/CommonLoader';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isLoading, user } = useAuth();

  if (isLoading || !user) {
    return <CommonLoader fullScreen />;
  }

  return <MainLayout>{children}</MainLayout>;
}
