import { Category } from '../category';

export interface Transaction {
  _id: string;
  userId: string;
  title: string;
  amount: number;
  categoryId: Category; // Populated
  type: 'income' | 'expense';
  date: string;
  note?: string;
  createdAt?: string;
}

export interface TransactionData {
  title: string;
  amount: number;
  categoryId: string;
  type: 'income' | 'expense';
  date: string;
  note?: string;
}

export interface TransactionFormData {
  type: 'income' | 'expense';
  title: string;
  amount: number;
  categoryId: string;
  date: string;
  note?: string;
}
