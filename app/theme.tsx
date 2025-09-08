'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#8b58eaff',
      light: '#4d65ffff',
      dark: '#4555c1ff',
    },
    secondary: {
      main: '#ff6b35',
      light: '#ff8a65',
      dark: '#d84315',
    },
    background: {
      default: '#ffffffff',
      paper: '#c9c9c9ff',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1.1rem',
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontSize: '1rem',
          padding: '12px 24px',
        },
        containedPrimary: {
          background: 'linear-gradient(45deg, #7b00ffff 30%, #009cccff 90%)',
          boxShadow: '0 3px 20px rgba(0, 255, 136, 0.3)',
          '&:hover': {
            background: 'linear-gradient(45deg, #0085ccff 30%, #006199ff 90%)',
            boxShadow: '0 6px 30px rgba(0, 255, 136, 0.4)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #454545ff 0%, #2a2a2a 100%)',
          border: '1px solid #333',
          borderRadius: 16,
        },
      },
    },
  },
});

export default theme;