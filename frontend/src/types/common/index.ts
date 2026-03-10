import { ButtonProps, CardProps } from '@mui/material';
import { IconName } from '@/components/common';

export interface CommonButtonProps extends ButtonProps {
  label?: string;
  loading?: boolean;
}

export interface CommonCardProps extends CardProps {
  title?: string;
  children: React.ReactNode;
}

export interface CommonLogoProps {
  size?: number;
  className?: string;
}

export type { CommonChartProps, CommonPieChartProps, CommonBarChartProps, CommonLineChartProps, BarConfig, LineConfig } from './charts';
export type { Severity, SnackbarContextType } from './snackbar';
