"use client";

import React from 'react';
import { CommonBox, CommonToolbar } from '../common';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
const drawWidth = 280;

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CommonBox sx={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      <Header drawerWidth={drawWidth} />
      <Sidebar />

      <CommonBox
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          pb: { xs: 10, sm: 10, md: 4 }, // Added bottom padding for mobile navigation
          width: { xs: '100%', md: `calc(100% - ${drawWidth}px)` },
          ml: { md: `${drawWidth}px` }, // Offset main content by sidebar width
          mt: 2,
          overflow: 'hidden',
          minWidth: 0
        }}
      >
        <CommonToolbar /> {/* Spacer */}
        {children}
      </CommonBox>
    </CommonBox>
  );
};
