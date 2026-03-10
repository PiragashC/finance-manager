"use client";

import React from 'react';
import { MenuItem, MenuItemProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonMenuItem: React.FC<MenuItemProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <MenuItem {...props} />;
};
