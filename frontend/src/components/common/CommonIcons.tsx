"use client";

import React from 'react';
import { SvgIconProps } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CategoryIcon from '@mui/icons-material/Category';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import LogoutIcon from '@mui/icons-material/ExitToApp';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

export type IconName = 
  | 'Dashboard' 
  | 'Transactions' 
  | 'Budgets' 
  | 'Categories' 
  | 'Edit' 
  | 'Delete' 
  | 'Close' 
  | 'Logout' 
  | 'Add' 
  | 'Search' 
  | 'Filter' 
  | 'Notifications' 
  | 'User' 
  | 'Income' 
  | 'Expense';

export const AppIcons: Record<IconName, React.ElementType> = {
  Dashboard: DashboardIcon,
  Transactions: ReceiptLongIcon,
  Budgets: AccountBalanceWalletIcon,
  Categories: CategoryIcon,
  Edit: EditIcon,
  Delete: DeleteIcon,
  Close: CloseIcon,
  Logout: LogoutIcon,
  Add: AddIcon,
  Search: SearchIcon,
  Filter: FilterListIcon,
  Notifications: NotificationsIcon,
  User: PersonIcon,
  Income: ArrowUpwardIcon,
  Expense: ArrowDownwardIcon,
};

interface CommonIconProps extends SvgIconProps {
  name: IconName;
}

export const CommonIcon: React.FC<CommonIconProps> = ({ name, ...props }) => {
  const IconComponent = AppIcons[name] || HelpIcon;
  return <IconComponent {...props} />;
};

// Fallback icon
import HelpIcon from '@mui/icons-material/Help';

// Keep named exports for backwards compatibility if needed, but prefer CommonIcon
export {
  DashboardIcon,
  ReceiptLongIcon,
  AccountBalanceWalletIcon,
  CategoryIcon,
  EditIcon,
  DeleteIcon,
  CloseIcon,
  LogoutIcon,
  AddIcon,
  SearchIcon,
  FilterListIcon,
  NotificationsIcon,
  PersonIcon,
  ArrowUpwardIcon,
  ArrowDownwardIcon
};
