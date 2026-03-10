"use client";

import React from 'react';
import { Button } from '@mui/material';
import { CommonButtonProps } from '@/types/common';

export const CommonButton: React.FC<CommonButtonProps> = ({ label, loading, disabled, ...props }) => {
  return (
    <Button
      disabled={loading || disabled}
      {...props}
    >
      {loading ? 'Processing...' : label}
    </Button>
  );
};
