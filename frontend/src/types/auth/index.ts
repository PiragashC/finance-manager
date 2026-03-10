export interface User {
  _id: string;
  name: string;
  email: string;
  token?: string;
}

export interface AuthResponse {
  statusCode: number;
  data: User;
  message: string;
  success: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
}

export type { AuthContextType } from './context';
