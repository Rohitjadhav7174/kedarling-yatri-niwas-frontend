import { createTheme, alpha } from '@mui/material/styles';

// Brand colours for Kedarling Yatri Nivas: deep maroon (from the logo), heritage gold, warm ivory.
export const brand = {
  maroon: '#6B0F1A',
  maroonDark: '#4A0A12',
  maroonLight: '#8C2430',
  gold: '#C9973A',
  goldLight: '#E0BE73',
  goldDark: '#9C7322',
  ivory: '#FBF6EE',
  sand: '#F3EADB',
  ink: '#221A17',
  muted: '#6B5E57',
  line: '#E8DDCC',
  footer: '#1E0A0E',
};

export const serif = '"Cormorant Garamond", "Playfair Display", Georgia, "Times New Roman", serif';
export const sans = ['"Jost"', '"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(',');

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
  shape: { borderRadius: 2 },
  typography: {
    fontFamily: sans,
    h1: { fontFamily: serif, fontWeight: 500, fontSize: '2.8rem', lineHeight: 1.1 },
    h2: { fontFamily: serif, fontWeight: 500, fontSize: '2.3rem', lineHeight: 1.15 },
    h3: { fontFamily: serif, fontWeight: 600, fontSize: '2rem', lineHeight: 1.2 },
    h4: { fontFamily: serif, fontWeight: 600, fontSize: '1.7rem', lineHeight: 1.25 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 500, letterSpacing: '0.01em' },
    overline: { fontWeight: 500, letterSpacing: '0.28em', fontSize: '0.74rem' },
    button: { fontWeight: 500 },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    body2: { lineHeight: 1.6 },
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
          borderRadius: 2,
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          fontSize: '0.8rem',
          fontWeight: 500,
          padding: '10px 26px',
          transition: 'background-color .2s, box-shadow .2s, transform .2s',
        },
        sizeLarge: { padding: '14px 34px', fontSize: '0.84rem' },
        sizeSmall: { padding: '6px 16px', fontSize: '0.74rem' },
        containedPrimary: {
          '&:hover': { backgroundColor: brand.maroonDark, boxShadow: `0 6px 16px ${alpha(brand.maroon, 0.25)}` },
        },
        containedSecondary: {
          color: '#fff',
          '&:hover': { backgroundColor: brand.goldDark },
        },
        outlined: { borderWidth: 1, '&:hover': { borderWidth: 1 } },
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: { borderColor: brand.line },
        rounded: { borderRadius: 4 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          boxShadow: '0 4px 20px rgba(34, 26, 23, 0.06)',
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
      styleOverrides: { root: { borderRadius: 4 } },
    },
    MuiAccordion: {
      styleOverrides: { root: { borderColor: brand.line } },
    },
  },
});

export default theme;
