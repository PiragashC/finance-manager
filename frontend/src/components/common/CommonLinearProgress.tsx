"use client";

import React from 'react';
import { LinearProgress, LinearProgressProps } from '@mui/material';

export const CommonLinearProgress: React.FC<LinearProgressProps> = (props) => {
  const { sx, ...otherProps } = props;
  
  return (
    <LinearProgress
      sx={{
        height: 8,
        borderRadius: 4,
        [`& .MuiLinearProgress-bar`]: {
          borderRadius: 4,
        },
        ...sx
      }}
      {...otherProps}
    />
  );
};
