import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Stack, Typography } from '@mui/material';
import { PhoneOutlined } from '@mui/icons-material';
import { SITE } from '../../siteConfig';
import { BOOKING_CLOSED, BOOKING_CLOSED_LABEL } from '../../bookingConfig';
import { Ornament } from './SectionHeading';
import Rankala from '../../Assets/Rankala.png';

// Full-width photo banner with a centred call to action.
function CtaBand({
  image = Rankala,
  title = 'Plan your stay near Shri Mahalaxmi Temple',
  subtitle = 'Comfortable AC and Non-AC rooms in the heart of Kolhapur. Book online or call us, we are happy to help.',
}) {
  return (
    <Box
      sx={{
        position: 'relative',
        color: '#fff',
        textAlign: 'center',
        backgroundImage: `url("${image}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: { md: 'fixed' },
        px: { xs: 3, md: 5 },
        py: { xs: 9, md: 14 },
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(74,10,18,0.82) 0%, rgba(30,10,14,0.88) 100%)',
        },
      }}
    >
      <Box sx={{ position: 'relative', maxWidth: 760, mx: 'auto' }}>
        <Typography variant="overline" sx={{ color: 'secondary.light', display: 'block', mb: 1.5 }}>
          Kedarling Yatri Nivas · Kolhapur
        </Typography>
        <Typography variant="h2" sx={{ color: '#fff', fontSize: { xs: '2.2rem', md: '3.3rem' } }}>
          {title}
        </Typography>
        <Ornament light sx={{ my: 3 }} />
        <Typography sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 300, fontSize: { md: '1.1rem' }, mb: 4.5 }}>
          {subtitle}
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
          <Button
            component={RouterLink}
            to="/HotelBookingForm"
            variant="contained"
            color="secondary"
            size="large"
            disabled={BOOKING_CLOSED}
            sx={{ '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.8)' } }}
          >
            {BOOKING_CLOSED ? BOOKING_CLOSED_LABEL : 'Book your stay'}
          </Button>
          <Button
            href={SITE.phoneTel}
            variant="outlined"
            size="large"
            startIcon={<PhoneOutlined />}
            sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.55)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' } }}
          >
            {SITE.phoneDisplay}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

export default CtaBand;
