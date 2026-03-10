"use client";

import React from 'react';
import { Toolbar, ToolbarProps } from '@mui/material';

export const CommonToolbar: React.FC<ToolbarProps> = ({ children, sx, ...props }) => {
  return (
    <Toolbar
      disableGutters
      sx={{
        mb: 2,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'stretch', sm: 'center' },
        gap: 2,
        ...sx
      }}
      {...props}
    >
      {children}
    </Toolbar>
  );
};
