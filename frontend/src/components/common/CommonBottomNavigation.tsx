"use client";

import React from 'react';
import { BottomNavigation, BottomNavigationProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonBottomNavigation: React.FC<BottomNavigationProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <BottomNavigation {...props} />;
};
