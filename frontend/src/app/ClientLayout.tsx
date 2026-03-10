"use client";

import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '../theme';
import { AuthProvider } from '../contexts/AuthContext';
import { SnackbarProvider, CommonSnackbar } from '../components/common/CommonSnackbar';


export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider>
        <AuthProvider>
          {children}
          <CommonSnackbar />
        </AuthProvider>
      </SnackbarProvider>
    </ThemeProvider>
  );
}
