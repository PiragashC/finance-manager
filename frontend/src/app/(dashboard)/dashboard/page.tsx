"use client";

import React, { useState, useEffect } from 'react';
import { Avatar } from '@mui/material';
import { useTranslations } from 'next-intl';
import { alpha } from '@mui/material/styles';
import {
  CommonPageHeader, CommonStatCard, CommonLoader, CommonCard, CommonBox, CommonTypography, CommonIcon, CommonLinearProgress
} from '../../../components/common';
import {
  ExpenseDistributionChart,
  IncomeVsExpenseChart,
  BudgetVsActualChart,
  RecentTransactionsChart
} from '../../../components/dashboard/DashboardCharts';
import {
  getSummary, getExpenseDistribution, getMonthlyOverview, getRecentTransactions, getBudgetVsActual
} from '../../../services/dashboardService';
import { formatCurrency } from '../../../utils/formatCurrency';

import { useSnackbar } from '../../../components/common/CommonSnackbar';

export default function DashboardPage() {
  const t = useTranslations('Dashboard');
  const tCommon = useTranslations('Common');
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState<any>(null);
  const [expenseData, setExpenseData] = useState<any[]>([]);
  const [monthlyData, setMonthlyData] = useState<any[]>([]);
  const [recentTx, setRecentTx] = useState<any[]>([]);

  const [budgetVsActualData, setBudgetVsActualData] = useState<any[]>([]);

  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, expRes, monRes, recentRes, budgetVsActualRes] = await Promise.all([
          getSummary(),
          getExpenseDistribution(),
          getMonthlyOverview(),
          getRecentTransactions(),
          getBudgetVsActual(),
        ]);

        setSummary(sumRes);
        setExpenseData(expRes);
        setMonthlyData(monRes);
        setRecentTx(recentRes);
        setBudgetVsActualData(budgetVsActualRes);
      } catch (e: any) {
        showSnackbar(e.response?.data?.message || t('errorLoading'), 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [showSnackbar, t]);

  if (loading) return <CommonLoader />;

  return (
    <CommonBox sx={{ width: '100%', overflow: 'hidden' }}>
      <CommonPageHeader title={t('title')} />

      <CommonBox sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr', lg: '1fr 1fr', xl: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
        <CommonStatCard
          title={t('totalBalance')}
          value={summary?.currentBalance || 0}
          color="primary.main"
          prefix={
            <Avatar sx={{ bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), color: 'primary.main', mr: 2 }}>
              <CommonIcon name="Budgets" />
            </Avatar>
          }
        />
        <CommonStatCard
          title={t('totalIncome')}
          value={summary?.totalIncome || 0}
          color="success.main"
          prefix={
            <Avatar sx={{ bgcolor: (theme) => alpha(theme.palette.success.main, 0.1), color: 'success.main', mr: 2 }}>
              <CommonIcon name="Income" />
            </Avatar>
          }
        />
        <CommonStatCard
          title={t('totalExpenses')}
          value={summary?.totalExpenses || 0}
          color="error.main"
          prefix={
            <Avatar sx={{ bgcolor: (theme) => alpha(theme.palette.error.main, 0.1), color: 'error.main', mr: 2 }}>
              <CommonIcon name="Expense" />
            </Avatar>
          }
        />
        <CommonStatCard
          title={`${t('budgetUsage')} (${t('thisMonth')})`}
          value={`${summary?.budgetUsageOverview?.percentage?.toFixed(0) || 0}%`}
          color={(summary?.budgetUsageOverview?.percentage || 0) > 80 ? 'error.main' : 'info.main'}
          isCurrency={false}
          progress={summary?.budgetUsageOverview?.percentage || 0}
          progressLabel={`${formatCurrency(summary?.budgetUsageOverview?.spent || 0)} ${tCommon('of')} ${formatCurrency(summary?.budgetUsageOverview?.budgeted || 0)}`}
          prefix={
            <Avatar sx={{ bgcolor: (theme) => alpha((summary?.budgetUsageOverview?.percentage || 0) > 80 ? theme.palette.error.main : theme.palette.info.main, 0.1), color: (summary?.budgetUsageOverview?.percentage || 0) > 80 ? 'error.main' : 'info.main', mr: 2 }}>
              <CommonIcon name="Budgets" />
            </Avatar>
          }
        />
      </CommonBox>

      <CommonBox sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '7fr 5fr', lg: '2fr 1fr' }, gap: 3, mb: 4 }}>
        <IncomeVsExpenseChart data={monthlyData} />
        <ExpenseDistributionChart data={expenseData} />
      </CommonBox>

      <CommonBox sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        <BudgetVsActualChart data={budgetVsActualData} />
        <RecentTransactionsChart data={recentTx} />
      </CommonBox>


    </CommonBox>
  );
}
