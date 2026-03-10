"use client";

import React from 'react';
import { Card, CardContent, CardProps, Box } from '@mui/material';
import { CommonTypography } from './CommonTypography';
import { CommonCardProps } from '@/types/common';

export const CommonCard: React.FC<CommonCardProps> = ({ title, children, ...props }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 3,
        borderRadius: 2
      }}
      {...props}
    >
      {title && (
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <CommonTypography variant="h6">{title}</CommonTypography>
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        {children}
      </CardContent>
    </Card>
  );
};
