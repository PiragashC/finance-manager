import api from './api';

export const getSummary = async () => {
  const response = await api.get('/dashboard/summary');
  return response.data.data;
};

export const getExpenseDistribution = async () => {
  const response = await api.get('/dashboard/expense-distribution');
  return response.data.data;
};

export const getMonthlyOverview = async () => {
  const response = await api.get('/dashboard/monthly-overview');
  return response.data.data;
};

export const getBudgetVsActual = async () => {
  const response = await api.get('/dashboard/budget-vs-actual');
  return response.data.data;
};

export const getRecentTransactions = async () => {
  const response = await api.get('/dashboard/recent-transactions');
  return response.data.data;
};
