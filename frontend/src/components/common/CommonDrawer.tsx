"use client";

import React from 'react';
import { Drawer, DrawerProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonDrawer: React.FC<DrawerProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <Drawer {...props} />;
};
