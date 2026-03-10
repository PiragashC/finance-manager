import { User } from './index';

export interface AuthContextType {
  user: User | null;
  loginState: (userData: User) => void;
  logoutState: () => void;
  isLoading: boolean;
}
