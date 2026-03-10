"use client";

import React from 'react';
import { Menu, MenuProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonMenu: React.FC<MenuProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <Menu {...props} />;
};
