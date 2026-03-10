import api from './api';
import { Category, CategoryData } from '../types/category';

export const getCategories = async (type?: string): Promise<Category[]> => {
  const url = type ? `/categories?type=${type}` : '/categories';
  const response = await api.get(url);
  return response.data.data;
};

export const createCategory = async (data: CategoryData): Promise<Category> => {
  const response = await api.post('/categories', data);
  return response.data.data;
};

export const updateCategory = async (id: string, data: CategoryData): Promise<Category> => {
  const response = await api.put(`/categories/${id}`, data);
  return response.data.data;
};

export const deleteCategory = async (id: string): Promise<void> => {
  await api.delete(`/categories/${id}`);
};
