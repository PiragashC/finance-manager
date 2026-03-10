import api from './api';
import { Transaction, TransactionData } from '../types/transaction';

export const getTransactions = async (filters?: any): Promise<Transaction[]> => {
  const params = new URLSearchParams();
  if (filters?.fromDate) params.append('fromDate', filters.fromDate);
  if (filters?.toDate) params.append('toDate', filters.toDate);
  if (filters?.category) params.append('category', filters.category);
  if (filters?.type) params.append('type', filters.type);

  const response = await api.get(`/transactions?${params.toString()}`);
  return response.data.data;
};

export const getTransactionById = async (id: string): Promise<Transaction> => {
  const response = await api.get(`/transactions/${id}`);
  return response.data.data;
};

export const createTransaction = async (data: TransactionData): Promise<Transaction> => {
  const response = await api.post('/transactions', data);
  return response.data.data;
};

export const updateTransaction = async (id: string, data: TransactionData): Promise<Transaction> => {
  const response = await api.put(`/transactions/${id}`, data);
  return response.data.data;
};

export const deleteTransaction = async (id: string): Promise<void> => {
  await api.delete(`/transactions/${id}`);
};
