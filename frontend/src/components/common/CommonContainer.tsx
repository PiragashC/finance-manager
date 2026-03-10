"use client";

import React from 'react';
import { Container, ContainerProps } from '@mui/material';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommonContainer: React.FC<ContainerProps & { component?: React.ElementType; [key: string]: any }> = (props) => {
  return <Container {...props} />;
};
