"use client";

import React from 'react';
import { BottomNavigationAction, BottomNavigationActionProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonBottomNavigationAction: React.FC<BottomNavigationActionProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <BottomNavigationAction {...props} />;
};
