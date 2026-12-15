import React, { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useScrollTrigger,
  useTheme,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close,
  PhoneOutlined,
  MailOutline,
  PlaceOutlined,
} from '@mui/icons-material';
import logo from '../../Assets/PH-Thane-City-purple-PNG-1White.png';
import { BOOKING_CLOSED, BOOKING_CLOSED_LABEL } from '../../bookingConfig';
import { NAV_LINKS, SITE } from '../../siteConfig';

const isActive = (pathname, to) => {
  if (to === '/') return pathname === '/' || pathname === '/home';
  if (to === '/rooms-card') return pathname === '/rooms-card' || pathname === '/HotelBookingForm';
  return pathname.toLowerCase().startsWith(to.toLowerCase());
};

function TopBar() {
  const item = { display: 'flex', alignItems: 'center', gap: 0.75, color: 'rgba(255,255,255,0.85)', fontSize: 13, textDecoration: 'none' };
  return (
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        justifyContent: 'space-between',
        alignItems: 'center',
        bgcolor: '#2A0E14',
        px: { md: 5 },
        py: 0.75,
      }}
    >
      <Stack direction="row" spacing={3}>
        <Box component="a" href={SITE.phoneTel} sx={{ ...item, '&:hover': { color: 'secondary.light' } }}>
          <PhoneOutlined sx={{ fontSize: 16 }} /> {SITE.phoneDisplay}
        </Box>
        <Box component="a" href={`mailto:${SITE.email}`} sx={{ ...item, '&:hover': { color: 'secondary.light' } }}>
          <MailOutline sx={{ fontSize: 16 }} /> {SITE.email}
        </Box>
      </Stack>
      <Box sx={item}>
        <PlaceOutlined sx={{ fontSize: 16, color: 'secondary.light' }} /> Near Shri Mahalaxmi Temple, Kolhapur
      </Box>
    </Box>
  );
}

function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 10 });

  const bookButton = (props = {}) => (
    <Button
      component={RouterLink}
      to="/HotelBookingForm"
      variant="contained"
      disabled={BOOKING_CLOSED}
      {...props}
    >
      {BOOKING_CLOSED ? BOOKING_CLOSED_LABEL : 'Book Now'}
    </Button>
  );

  return (
    <>
      <TopBar />
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(10px)',
          color: 'text.primary',
          borderBottom: 1,
          borderColor: 'divider',
          boxShadow: scrolled ? '0 6px 20px rgba(42,30,26,0.08)' : 'none',
          transition: 'box-shadow .25s',
        }}
      >
        <Toolbar sx={{ px: { xs: 2, sm: 3, md: 5 }, minHeight: { xs: 64, md: 76 }, justifyContent: 'space-between' }}>
          <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center', height: { xs: 48, md: 58 } }}>
            <img src={logo} alt={SITE.name} style={{ height: '100%' }} />
          </Box>

          {!isMobile ? (
            <Stack direction="row" alignItems="center" spacing={{ md: 1, lg: 2 }}>
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.to);
                return (
                  <Button
                    key={link.to}
                    component={RouterLink}
                    to={link.to}
                    sx={{
                      color: active ? 'primary.main' : 'text.primary',
                      fontWeight: active ? 700 : 500,
                      px: 1.5,
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 12,
                        right: 12,
                        bottom: 4,
                        height: 2,
                        borderRadius: 2,
                        bgcolor: 'secondary.main',
                        transform: active ? 'scaleX(1)' : 'scaleX(0)',
                        transition: 'transform .25s',
                      },
                      '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
                      '&:hover::after': { transform: 'scaleX(1)' },
                    }}
                  >
                    {link.label}
                  </Button>
                );
              })}
              <Box sx={{ pl: 1 }}>{bookButton({ sx: { px: 3 } })}</Box>
            </Stack>
          ) : (
            <IconButton aria-label="Open menu" onClick={() => setOpen(true)} edge="end">
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: 300, maxWidth: '85vw' } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5 }}>
          <img src={logo} alt={SITE.name} style={{ height: 44 }} />
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)}>
            <Close />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1 }}>
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.to);
            return (
              <ListItemButton
                key={link.to}
                component={RouterLink}
                to={link.to}
                onClick={() => setOpen(false)}
                selected={active}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  '&.Mui-selected': { bgcolor: 'rgba(122,28,42,0.07)', color: 'primary.main' },
                }}
              >
                <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: active ? 700 : 500 }} />
              </ListItemButton>
            );
          })}
        </List>
        <Box sx={{ px: 2, mt: 'auto', pb: 3 }}>
          {bookButton({ fullWidth: true, size: 'large', onClick: () => setOpen(false) })}
          <Button fullWidth variant="outlined" startIcon={<PhoneOutlined />} href={SITE.phoneTel} sx={{ mt: 1.5 }}>
            Call {SITE.phoneDisplay}
          </Button>
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 2, textAlign: 'center' }}>
            Near Shri Mahalaxmi Temple, Kolhapur
          </Typography>
        </Box>
      </Drawer>
    </>
  );
}

export default Header;
