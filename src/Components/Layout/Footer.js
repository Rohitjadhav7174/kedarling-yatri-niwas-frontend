import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Divider, Grid, IconButton, Link, Stack, Tooltip, Typography } from '@mui/material';
import {
  PlaceOutlined,
  PhoneOutlined,
  MailOutline,
  WhatsApp,
  DirectionsOutlined,
  EventAvailableOutlined,
} from '@mui/icons-material';
import { BOOKING_CLOSED, BOOKING_CLOSED_LABEL } from '../../bookingConfig';
import { NAV_LINKS, SITE, whatsappLink } from '../../siteConfig';

const heading = {
  color: '#fff',
  fontWeight: 700,
  fontSize: 15,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  mb: 2,
};
const text = { color: 'rgba(255,255,255,0.72)', fontSize: 14.5, lineHeight: 1.8 };
const link = { ...text, textDecoration: 'none', '&:hover': { color: 'secondary.light' } };

function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#1E0A0E', color: '#fff', position: 'relative' }}>
      <Box sx={{ height: 3, background: 'linear-gradient(90deg, #9C7322, #E0BE73, #9C7322)' }} />
      <Box sx={{ px: { xs: 2, sm: 3, md: 5 }, pt: { xs: 6, md: 8 }, pb: 4 }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid item xs={12} md={4}>
            <Typography sx={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: 26, fontWeight: 600, color: '#fff' }}>
              {SITE.name}
            </Typography>
            <Typography sx={{ color: 'secondary.light', fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase', mt: 0.5 }}>
              Kolhapur · Since 1955
            </Typography>
            <Typography sx={{ ...text, mt: 2, maxWidth: 380 }}>
              A trusted Kolhapur name offering comfortable AC and Non-AC rooms near Shri Mahalaxmi Temple.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2.5 }}>
              {[
                { icon: <WhatsApp />, label: 'WhatsApp', href: whatsappLink('Hello, I would like to know about room availability.') },
                { icon: <PhoneOutlined />, label: 'Call', href: SITE.phoneTel },
                { icon: <MailOutline />, label: 'Email', href: `mailto:${SITE.email}` },
                { icon: <DirectionsOutlined />, label: 'Directions', href: SITE.directions },
              ].map((s) => (
                <Tooltip key={s.label} title={s.label}>
                  <IconButton
                    component="a"
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    sx={{
                      color: '#fff',
                      bgcolor: 'rgba(255,255,255,0.08)',
                      '&:hover': { bgcolor: 'secondary.main' },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography sx={heading}>Explore</Typography>
            <Stack spacing={0.5}>
              {NAV_LINKS.map((l) => (
                <Link key={l.to} component={RouterLink} to={l.to} sx={link}>
                  {l.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography sx={heading}>Contact</Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', gap: 1.25 }}>
                <PlaceOutlined sx={{ color: 'secondary.light', fontSize: 20, mt: 0.4 }} />
                <Typography sx={text}>
                  {SITE.addressLines.map((l) => (
                    <React.Fragment key={l}>
                      {l}
                      <br />
                    </React.Fragment>
                  ))}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.25 }}>
                <PhoneOutlined sx={{ color: 'secondary.light', fontSize: 20, mt: 0.4 }} />
                <Box>
                  <Link href={SITE.phoneTel} sx={link}>
                    {SITE.phoneDisplay}
                  </Link>
                  <Typography sx={{ ...text, fontSize: 13 }}>{SITE.manager}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.25 }}>
                <MailOutline sx={{ color: 'secondary.light', fontSize: 20, mt: 0.4 }} />
                <Link href={`mailto:${SITE.email}`} sx={{ ...link, wordBreak: 'break-all' }}>
                  {SITE.email}
                </Link>
              </Box>
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography sx={heading}>Plan your visit</Typography>
            <Typography sx={{ ...text, mb: 2 }}>
              Book online in a few steps, or call us and our team will help you choose the right room.
            </Typography>
            <Stack spacing={1.25}>
              <Button
                component={RouterLink}
                to="/HotelBookingForm"
                variant="contained"
                color="secondary"
                startIcon={<EventAvailableOutlined />}
                disabled={BOOKING_CLOSED}
                sx={{ '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.6)' } }}
              >
                {BOOKING_CLOSED ? BOOKING_CLOSED_LABEL : 'Book your stay'}
              </Button>
              <Button
                href={SITE.directions}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                startIcon={<DirectionsOutlined />}
                sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.35)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.06)' } }}
              >
                Get directions
              </Button>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mt: { xs: 5, md: 7 }, mb: 3 }} />
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          spacing={1}
          sx={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}
        >
          <span>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </span>
          <span>Near Shri Mahalaxmi Temple, Kolhapur</span>
        </Stack>
      </Box>
    </Box>
  );
}

export default Footer;
