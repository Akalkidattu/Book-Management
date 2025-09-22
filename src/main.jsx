import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

const theme = createTheme({
  palette: {
    primary: { main: '#604020' },
    secondary: { main: '#786448' },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "'Georgia', serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,
          borderRadius: 4,
          color: '#604020',
        },
        containedPrimary: {
          color: 'white',
          backgroundColor: '#786448',
          '&:hover': {
            backgroundColor: '#5d4f38',
          },
        },
        containedSecondary: {
          backgroundColor: '#eee8dc',
          color: '#604020',
          '&:hover': {
            backgroundColor: '#d9d4c3',
          },
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: '#604020',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '& fieldset': {
            borderColor: '#c7b89e',
          },
          '&:hover fieldset': {
            borderColor: '#786448',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#604020',
          },
        }
      }
    }
  }
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter>
      <App />
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  </ThemeProvider>
);
