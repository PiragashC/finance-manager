"use client";

import React from 'react';
import { CommonCard, CommonPieChart, CommonBarChart, CommonLineChart } from '../common';
import { useTheme } from '@mui/material/styles';

export const ExpenseDistributionChart = ({ data }: { data: any[] }) => {
  return (
    <CommonCard title="Expense Distribution">
      <CommonPieChart 
        data={data}
        dataKey="amount"
        nameKey="categoryName"
      />
    </CommonCard>
  );
};

export const IncomeVsExpenseChart = ({ data }: { data: any[] }) => {
  const theme = useTheme();
  return (
    <CommonCard title="Cash Flow (Last 6 Months)">
      <CommonBarChart 
        data={data}
        xAxisKey="month"
        bars={[
          { dataKey: "income", name: "Income", color: theme.palette.success.main },
          { dataKey: "expense", name: "Expense", color: theme.palette.error.main }
        ]}
      />
    </CommonCard>
  );
};

export const BudgetVsActualChart = ({ data }: { data: any[] }) => {
  const theme = useTheme();
  return (
    <CommonCard title="Budget vs Actual Spending">
      <CommonBarChart 
        data={data}
        xAxisKey="categoryName"
        bars={[
          { dataKey: "allocated", name: "Budgeted", color: theme.palette.primary.main },
          { dataKey: "spent", name: "Actual Spent", color: theme.palette.warning.dark }
        ]}
      />
    </CommonCard>
  );
};

export const RecentTransactionsChart = ({ data }: { data: any[] }) => {
  const theme = useTheme();
  const chartData = React.useMemo(() => {
    if (!data) return [];
    return [...data].reverse().map(tx => ({
      title: tx.title,
      amount: tx.amount,
      date: new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      income: tx.type === 'income' ? tx.amount : 0,
      expense: tx.type === 'expense' ? tx.amount : 0
    }));
  }, [data]);

  return (
    <CommonCard title="Recent Transactions Trend">
      <CommonLineChart 
        data={chartData}
        xAxisKey="date"
        lines={[
          { dataKey: "income", name: "Income", color: theme.palette.success.main },
          { dataKey: "expense", name: "Expense", color: theme.palette.error.main }
        ]}
      />
    </CommonCard>
  );
};
