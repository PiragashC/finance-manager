import api from './api';
import { User } from '../types/auth';

export const register = async (userData: any): Promise<User> => {
  const response = await api.post('/auth/register', userData);
  return response.data.data;
};

export const login = async (userData: any): Promise<User> => {
  const response = await api.post('/auth/login', userData);
  return response.data.data;
};

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout');
};
