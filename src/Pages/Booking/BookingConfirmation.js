import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  GlobalStyles,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { CheckCircle, PrintOutlined, WhatsApp, PhoneOutlined } from '@mui/icons-material';
import {
  bookingReference,
  formatDate,
  formatINR,
  HOTEL_PHONE_DISPLAY,
  HOTEL_PHONE_TEL,
  bookingWhatsappLink,
  normalisePhone,
  roomTypeInfo,
} from './bookingUtils';
import { groupSelectedRooms } from './BookingSummary';

const Detail = ({ label, children }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.75 }}>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body2" fontWeight={600} sx={{ textAlign: 'right' }}>
      {children}
    </Typography>
  </Box>
);

function BookingConfirmation({ booking }) {
  const ref = bookingReference(booking.id);
  const nights = booking.nights;
  const whatsappLink = bookingWhatsappLink(booking);

  return (
    <>
      <GlobalStyles
        styles={{
          '@media print': {
            'body *': { visibility: 'hidden' },
            '#booking-confirmation, #booking-confirmation *': { visibility: 'visible' },
            '#booking-confirmation': { position: 'absolute', left: 0, top: 0, width: '100%', boxShadow: 'none', border: 0 },
            '.no-print': { display: 'none !important' },
          },
        }}
      />
      <Paper
        id="booking-confirmation"
        variant="outlined"
        sx={{ borderRadius: 3, overflow: 'hidden', maxWidth: 720, mx: 'auto' }}
      >
        <Box sx={{ background: 'linear-gradient(135deg, #6B0F1A 0%, #4A0A12 100%)', color: 'common.white', textAlign: 'center', py: { xs: 3, sm: 4 }, px: 2 }}>
          <CheckCircle sx={{ fontSize: 56, color: '#E0BE73' }} />
          <Typography variant="h4" sx={{ mt: 1 }}>
            Booking received!
          </Typography>
          <Typography sx={{ opacity: 0.9 }}>Thank you, {booking.guest.name.split(' ')[0]}.</Typography>
        </Box>

        <Box sx={{ p: { xs: 2, sm: 4 } }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Booking ID
            </Typography>
            <Typography variant="h4" fontWeight={800} letterSpacing={2} sx={{ fontFamily: 'Inter, sans-serif', fontVariantNumeric: 'lining-nums' }}>
              {ref}
            </Typography>
            <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 1 }}>
              <Chip
                size="small"
                color={booking.paymentMethod === 'online' ? 'warning' : 'default'}
                label={booking.paymentMethod === 'online' ? 'UPI payment · verification pending' : 'Pay at hotel'}
              />
            </Stack>
          </Box>

          <Box
            className="no-print"
            sx={{
              mb: 3,
              p: { xs: 2, sm: 2.5 },
              border: '1px solid #BFE5CC',
              bgcolor: '#F1FBF4',
              borderRadius: 1,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'stretch', sm: 'center' },
              gap: 2,
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <WhatsApp sx={{ color: '#1FA855' }} /> Send booking details on WhatsApp
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {booking.whatsappOpened
                  ? 'WhatsApp has opened with your booking details. Just tap Send so our team can confirm quickly. If it did not open, use this button.'
                  : 'Your booking details are ready in WhatsApp. Tap the button, then tap Send so our team can confirm quickly.'}
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<WhatsApp />}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ bgcolor: '#1FA855', flexShrink: 0, '&:hover': { bgcolor: '#178A45' } }}
            >
              Send on WhatsApp
            </Button>
          </Box>

          <Divider />
          <Box sx={{ py: 1.5 }}>
            <Detail label="Check-in">{formatDate(booking.stay.checkIn)}</Detail>
            <Detail label="Check-out">{formatDate(booking.stay.checkOut)}</Detail>
            <Detail label="Duration">
              {nights} night{nights > 1 ? 's' : ''}
            </Detail>
            <Detail label="Guests">
              {booking.stay.adults} adult{booking.stay.adults > 1 ? 's' : ''}
              {booking.stay.children ? `, ${booking.stay.children} child${booking.stay.children > 1 ? 'ren' : ''}` : ''}
            </Detail>
            {groupSelectedRooms(booking.rooms).map((line) => (
              <Detail key={`${line.key}-${line.price}`} label={`${line.count} × ${roomTypeInfo(line.key).name}`}>
                {formatINR(line.price * line.count * nights)}
              </Detail>
            ))}
            <Detail label="Room numbers">{booking.rooms.map((r) => r.roomNumber).join(', ')}</Detail>
          </Box>
          <Divider />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', py: 2 }}>
            <Typography fontWeight={700}>Total</Typography>
            <Typography variant="h5" fontWeight={800} color="primary.main">
              {formatINR(booking.total)}
            </Typography>
          </Box>
          <Divider />
          <Box sx={{ py: 1.5 }}>
            <Detail label="Guest">{booking.guest.name}</Detail>
            <Detail label="Mobile">+91 {normalisePhone(booking.guest.phone)}</Detail>
            {booking.guest.email && <Detail label="Email">{booking.guest.email}</Detail>}
          </Box>

          <Alert severity="info" sx={{ mt: 1, '& a': { color: 'primary.main', fontWeight: 600 } }}>
            {booking.paymentMethod === 'online'
              ? 'We will verify your UPI payment and confirm your booking. '
              : `Please pay ${formatINR(booking.total)} at the front desk at check-in. `}
            For any help, call <a href={HOTEL_PHONE_TEL}>{HOTEL_PHONE_DISPLAY}</a> and quote your booking ID.
            {booking.guest.email && booking.emailSent ? ` A copy has been sent to ${booking.guest.email}.` : ''}
          </Alert>

          <Stack
            className="no-print"
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ mt: 3 }}
          >
            <Button fullWidth variant="contained" startIcon={<PrintOutlined />} onClick={() => window.print()}>
              Print / Save PDF
            </Button>
            <Button fullWidth variant="outlined" startIcon={<PhoneOutlined />} href={HOTEL_PHONE_TEL}>
              Call hotel
            </Button>
          </Stack>
          <Box className="no-print" sx={{ textAlign: 'center', mt: 2 }}>
            <Button component={RouterLink} to="/">
              Back to home
            </Button>
          </Box>
        </Box>
      </Paper>
    </>
  );
}

export default BookingConfirmation;
