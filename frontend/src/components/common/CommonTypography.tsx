"use client";

import React from 'react';
import { Typography, TypographyProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonTypography: React.FC<TypographyProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <Typography {...props} />;
};
