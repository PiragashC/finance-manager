import api from './api';
import { Budget, BudgetProgress, BudgetData } from '../types/budget';

export const getBudgets = async (): Promise<Budget[]> => {
  const response = await api.get('/budgets');
  return response.data.data;
};

export const createBudget = async (data: BudgetData): Promise<Budget> => {
  const response = await api.post('/budgets', data);
  return response.data.data;
};

export const updateBudget = async (id: string, data: BudgetData): Promise<Budget> => {
  const response = await api.put(`/budgets/${id}`, data);
  return response.data.data;
};

export const deleteBudget = async (id: string): Promise<void> => {
  await api.delete(`/budgets/${id}`);
};

export const getBudgetProgress = async (month?: number, year?: number): Promise<BudgetProgress[]> => {
  const params = new URLSearchParams();
  if (month) params.append('month', month.toString());
  if (year) params.append('year', year.toString());
  
  const response = await api.get(`/budgets/progress?${params.toString()}`);
  return response.data.data;
};
