"use client";

import React from 'react';
import { Box, BoxProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonBox: React.FC<BoxProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <Box {...props} />;
};
