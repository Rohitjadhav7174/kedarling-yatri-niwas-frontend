import { createTheme, alpha } from '@mui/material/styles';

// Brand colours for Kedarling Yatri Nivas: deep maroon (from the logo), heritage gold, warm ivory.
export const brand = {
  maroon: '#7A1C2A',
  maroonDark: '#561320',
  maroonLight: '#9E3445',
  gold: '#B8892E',
  goldLight: '#D9B46A',
  goldDark: '#8E6820',
  ivory: '#FAF7F2',
  sand: '#F1EAE0',
  ink: '#2A1E1A',
  muted: '#6E625B',
  line: '#E7DED3',
  footer: '#2A0E14',
};

const serif = '"Playfair Display", Georgia, "Times New Roman", serif';
const sans = ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(',');

const theme = createTheme({
  palette: {
    primary: {
      main: brand.maroon,
      light: brand.maroonLight,
      dark: brand.maroonDark,
      contrastText: '#ffffff',
    },
    secondary: {
      main: brand.gold,
      light: brand.goldLight,
      dark: brand.goldDark,
      contrastText: '#ffffff',
    },
    background: {
      default: brand.ivory,
      paper: '#ffffff',
    },
    text: {
      primary: brand.ink,
      secondary: brand.muted,
    },
    divider: brand.line,
  },
  shape: { borderRadius: 5 },
  typography: {
    fontFamily: sans,
    h1: { fontFamily: serif, fontWeight: 600, fontSize: '2.5rem', lineHeight: 1.2 },
    h2: { fontFamily: serif, fontWeight: 600, fontSize: '2rem', lineHeight: 1.25 },
    h3: { fontFamily: serif, fontWeight: 600, fontSize: '1.75rem', lineHeight: 1.3 },
    h4: { fontFamily: serif, fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.35 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    overline: { fontWeight: 600, letterSpacing: '0.18em' },
    button: { fontWeight: 600 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: brand.ivory },
        a: { color: brand.maroon },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          padding: '8px 22px',
          transition: 'background-color .2s, box-shadow .2s, transform .2s',
        },
        sizeLarge: { padding: '11px 28px', fontSize: '1rem' },
        containedPrimary: {
          '&:hover': { backgroundColor: brand.maroonDark, boxShadow: `0 6px 16px ${alpha(brand.maroon, 0.25)}` },
        },
        containedSecondary: {
          color: '#fff',
          '&:hover': { backgroundColor: brand.goldDark },
        },
        outlined: { borderWidth: 1.5, '&:hover': { borderWidth: 1.5 } },
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: { borderColor: brand.line },
        rounded: { borderRadius: 14 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          boxShadow: '0 4px 20px rgba(42, 30, 26, 0.06)',
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#fff',
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: brand.goldLight },
        },
        notchedOutline: { borderColor: brand.line },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 500 },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: brand.line,
          '&.Mui-active': { color: brand.maroon },
          '&.Mui-completed': { color: brand.gold },
        },
        text: { fontWeight: 700 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        label: {
          '&.Mui-active': { fontWeight: 700, color: brand.ink },
          '&.Mui-completed': { fontWeight: 600, color: brand.ink },
        },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 10 } },
    },
    MuiAccordion: {
      styleOverrides: { root: { borderColor: brand.line } },
    },
  },
});

export default theme;
