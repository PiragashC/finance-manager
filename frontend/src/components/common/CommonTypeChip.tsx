"use client";

import React from 'react';
import { Chip, ChipProps } from '@mui/material';

interface CommonTypeChipProps extends Omit<ChipProps, 'color'> {
  type: 'income' | 'expense' | string;
  label: string;
}

export const CommonTypeChip: React.FC<CommonTypeChipProps> = ({ type, label, ...props }) => {
  const color = type === 'income' ? 'success' : type === 'expense' ? 'error' : 'default';

  return (
    <Chip
      label={label}
      color={color as any}
      size="small"
      variant="outlined"
      {...props}
    />
  );
};
