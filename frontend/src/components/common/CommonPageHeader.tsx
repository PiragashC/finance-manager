"use client";

import React from 'react';
import { Box, Typography } from '@mui/material';

interface CommonPageHeaderProps {
  title: string;
  action?: React.ReactNode;
}

export const CommonPageHeader: React.FC<CommonPageHeaderProps> = ({ title, action }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: { xs: 'column', sm: 'row' },
      justifyContent: 'space-between', 
      alignItems: { xs: 'flex-start', sm: 'center' }, 
      gap: 2,
      mb: 4 
    }}>
      <Typography variant="h4" component="h1" fontWeight="bold">
        {title}
      </Typography>
      {action && (
        <Box>
          {action}
        </Box>
      )}
    </Box>
  );
};
