"use client";

import React from 'react';
import { Box, CircularProgress } from '@mui/material';

interface CommonLoaderProps {
  fullScreen?: boolean;
}

export const CommonLoader: React.FC<CommonLoaderProps> = ({ fullScreen = false }) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        height: fullScreen ? '100vh' : '100%',
        width: '100%',
        p: fullScreen ? 0 : 4
      }}
    >
      <CircularProgress />
    </Box>
  );
};
