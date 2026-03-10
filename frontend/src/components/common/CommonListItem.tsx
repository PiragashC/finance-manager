"use client";

import React from 'react';
import { ListItem, ListItemProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonListItem: React.FC<ListItemProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <ListItem {...props} />;
};
