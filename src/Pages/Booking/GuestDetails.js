import React from 'react';
import { Grid, InputAdornment, Paper, TextField, Typography } from '@mui/material';
import { isValidEmail, isValidPhone } from './bookingUtils';

export const validateGuest = (guest) => {
  const errors = {};
  if (!guest.name.trim() || guest.name.trim().length < 2) errors.name = 'Please enter the full name of the main guest.';
  if (!isValidPhone(guest.phone)) errors.phone = 'Enter a valid 10-digit mobile number.';
  if (!isValidEmail(guest.email)) errors.email = 'Enter a valid email address, or leave it blank.';
  return errors;
};

function GuestDetails({ guest, onChange, errors, showErrors }) {
  const set = (field) => (e) => onChange({ ...guest, [field]: e.target.value });
  const err = (field) => (showErrors ? errors[field] : undefined);

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
      <Typography variant="h6" fontWeight={700}>
        Guest details
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        We'll use these details to confirm your booking.
      </Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            required
            label="Full name"
            autoComplete="name"
            value={guest.name}
            onChange={set('name')}
            error={!!err('name')}
            helperText={err('name') || 'As on your photo ID'}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Mobile number"
            type="tel"
            autoComplete="tel-national"
            inputProps={{ inputMode: 'tel', maxLength: 14 }}
            InputProps={{ startAdornment: <InputAdornment position="start">+91</InputAdornment> }}
            value={guest.phone}
            onChange={set('phone')}
            error={!!err('phone')}
            helperText={err('phone') || 'For booking confirmation'}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Email (optional)"
            type="email"
            autoComplete="email"
            value={guest.email}
            onChange={set('email')}
            error={!!err('email')}
            helperText={err('email') || 'We will email your confirmation'}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="City / Address (optional)"
            autoComplete="address-level2"
            value={guest.address}
            onChange={set('address')}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Expected arrival time (optional)"
            type="time"
            InputLabelProps={{ shrink: true }}
            value={guest.arrivalTime}
            onChange={set('arrivalTime')}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            minRows={3}
            label="Special requests (optional)"
            placeholder="E.g. early check-in, extra bed, ground-floor room"
            inputProps={{ maxLength: 500 }}
            value={guest.specialRequests}
            onChange={set('specialRequests')}
            helperText={`${guest.specialRequests.length}/500 · Requests are subject to availability`}
          />
        </Grid>
      </Grid>
    </Paper>
  );
}

export default GuestDetails;
