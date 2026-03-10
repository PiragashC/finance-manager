export interface Category {
  _id: string;
  name: string;
  type: 'income' | 'expense';
  userId?: string;
}

export interface CategoryData {
  name: string;
  type: 'income' | 'expense';
}

export interface CategoryFormData {
  name: string;
  type: 'income' | 'expense';
}
