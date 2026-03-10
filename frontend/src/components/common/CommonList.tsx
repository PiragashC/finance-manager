"use client";

import React from 'react';
import { List, ListProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonList: React.FC<ListProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <List {...props} />;
};
