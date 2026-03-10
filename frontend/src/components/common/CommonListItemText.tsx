"use client";

import React from 'react';
import { ListItemText, ListItemTextProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonListItemText: React.FC<ListItemTextProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <ListItemText {...props} />;
};
