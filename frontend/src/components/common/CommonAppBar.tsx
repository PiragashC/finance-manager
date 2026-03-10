"use client";

import React from 'react';
import { AppBar, AppBarProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonAppBar: React.FC<AppBarProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <AppBar {...props} />;
};
