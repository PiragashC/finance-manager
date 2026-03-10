"use client";

import React from 'react';
import { ListItemButton, ListItemButtonProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonListItemButton: React.FC<ListItemButtonProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <ListItemButton {...props} />;
};
