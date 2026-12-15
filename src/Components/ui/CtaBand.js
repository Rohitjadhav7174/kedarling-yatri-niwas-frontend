import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Stack, Typography } from '@mui/material';
import { PhoneOutlined, EventAvailableOutlined } from '@mui/icons-material';
import { SITE } from '../../siteConfig';
import { BOOKING_CLOSED, BOOKING_CLOSED_LABEL } from '../../bookingConfig';

function CtaBand({ title = 'Plan your stay near Shri Mahalaxmi Temple', subtitle = 'Comfortable AC and Non-AC rooms in the heart of Kolhapur. Book online or call us — we are happy to help.' }) {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(120deg, #561320 0%, #7A1C2A 60%, #8E2A38 100%)',
        color: '#fff',
        px: { xs: 2, sm: 3, md: 5 },
        py: { xs: 6, md: 8 },
        '&::after': {
          content: '""',
          position: 'absolute',
          right: -120,
          top: -120,
          width: 380,
          height: 380,
          borderRadius: '50%',
          border: '40px solid rgba(217,180,106,0.12)',
        },
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        alignItems={{ xs: 'flex-start', md: 'center' }}
        justifyContent="space-between"
        sx={{ position: 'relative', zIndex: 1 }}
      >
        <Box sx={{ maxWidth: 720 }}>
          <Typography variant="overline" sx={{ color: 'secondary.light' }}>
            Kedarling Yatri Nivas
          </Typography>
          <Typography variant="h2" sx={{ color: '#fff', fontSize: { xs: '1.8rem', md: '2.4rem' }, mt: 0.5 }}>
            {title}
          </Typography>
          <Typography sx={{ mt: 1.5, color: 'rgba(255,255,255,0.85)' }}>{subtitle}</Typography>
        </Box>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ width: { xs: '100%', md: 'auto' }, flexShrink: 0 }}>
          <Button
            component={RouterLink}
            to="/HotelBookingForm"
            variant="contained"
            color="secondary"
            size="large"
            startIcon={<EventAvailableOutlined />}
            disabled={BOOKING_CLOSED}
            sx={{ '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.75)' } }}
          >
            {BOOKING_CLOSED ? BOOKING_CLOSED_LABEL : 'Book your stay'}
          </Button>
          <Button
            href={SITE.phoneTel}
            variant="outlined"
            size="large"
            startIcon={<PhoneOutlined />}
            sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.6)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' } }}
          >
            {SITE.phoneDisplay}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}

export default CtaBand;
