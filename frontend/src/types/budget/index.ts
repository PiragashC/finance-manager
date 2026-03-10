import { Category } from '../category';

export interface Budget {
  _id: string;
  userId: string;
  categoryId: Category;
  amount: number;
  month: number;
  year: number;
}

export interface BudgetProgress extends Omit<Budget, 'categoryId'> {
  category: Category;
  spent: number;
  remaining: number;
  percentageUsed: number;
}

export interface BudgetData {
  categoryId: string;
  amount: number;
  month: number;
  year: number;
}

export interface BudgetFormData {
  categoryId: string;
  amount: number;
  month: number;
  year: number;
}
