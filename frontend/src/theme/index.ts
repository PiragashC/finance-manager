"use client";

import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2b52ff', // Vibrant blue
      light: '#7090FF',
      dark: '#002ecb',
    },
    secondary: {
      main: '#ff2b52', // Vibrant pink-red
      light: '#ff6b84',
      dark: '#c4002d',
    },
    success: {
      main: '#00C48C', // Aesthetic green
    },
    error: {
      main: '#FF647C', // Aesthetic soft red
    },
    warning: {
      main: '#FFBB28', // Warning yellow
      dark: '#FF8042', // Warning orange
    },
    info: {
      main: '#8B5CF6', // Info purple
    },
    background: {
      default: '#F4F7FE',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2B3674',
      secondary: '#A3AED0',
    },
    divider: '#E2E8F0',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    }
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
            transform: 'translateY(-1px)',
            transition: 'all 0.2s',
          }
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 8px 24px rgba(43, 54, 116, 0.05)',
          borderRadius: 20,
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
          }
        }
      }
    }
  }
});
