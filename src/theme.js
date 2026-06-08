import { createTheme } from '@mui/material/styles';

// A warm, editorial palette — ink + terracotta accent — to avoid the
// generic "purple-on-white" SaaS look. Display headings use Fraunces;
// UI text uses Plus Jakarta Sans.
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1f2421', contrastText: '#faf7f2' }, // deep ink
    secondary: { main: '#c45e3b' }, // terracotta accent
    background: { default: '#faf7f2', paper: '#ffffff' },
    text: { primary: '#1f2421', secondary: '#5c6360' },
    success: { main: '#3d7d5a' },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
    h1: { fontFamily: '"Fraunces", serif', fontWeight: 600 },
    h2: { fontFamily: '"Fraunces", serif', fontWeight: 600 },
    h3: { fontFamily: '"Fraunces", serif', fontWeight: 600 },
    h4: { fontFamily: '"Fraunces", serif', fontWeight: 600 },
    h5: { fontFamily: '"Fraunces", serif', fontWeight: 600 },
    h6: { fontWeight: 700, letterSpacing: '-0.01em' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: { root: { borderRadius: 10, paddingInline: 18 } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #ece6dc',
          boxShadow: '0 1px 2px rgba(31,36,33,0.04)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { boxShadow: '0 1px 0 rgba(31,36,33,0.08)' },
      },
    },
  },
});

export default theme;
