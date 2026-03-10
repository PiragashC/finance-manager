import { IconName } from '@/components/common';

export interface MenuItemConfig {
  translationKey: string;
  iconName: IconName;
  path: string;
}

export const MAIN_MENU_ITEMS: MenuItemConfig[] = [
  { translationKey: 'dashboard', iconName: 'Dashboard', path: '/dashboard' },
  { translationKey: 'transactions', iconName: 'Transactions', path: '/transactions' },
  { translationKey: 'budgets', iconName: 'Budgets', path: '/budgets' },
  { translationKey: 'categories', iconName: 'Categories', path: '/categories' },
];
