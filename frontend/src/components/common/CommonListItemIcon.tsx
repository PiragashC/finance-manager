"use client";

import React from 'react';
import { ListItemIcon, ListItemIconProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonListItemIcon: React.FC<ListItemIconProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <ListItemIcon {...props} />;
};
