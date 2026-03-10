"use client";

import React from 'react';
import { Paper, PaperProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonPaper: React.FC<PaperProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <Paper {...props} />;
};
