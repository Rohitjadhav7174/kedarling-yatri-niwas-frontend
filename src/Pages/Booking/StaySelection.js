import React from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import {
  Add,
  Remove,
  PersonOutline,
  CheckCircleOutline,
  Refresh,
} from '@mui/icons-material';
import {
  addDaysYMD,
  formatINR,
  fromYMD,
  MAX_NIGHTS,
  MAX_ROOMS_PER_TYPE,
  roomTypeInfo,
  todayYMD,
  toYMD,
  HOTEL_PHONE_DISPLAY,
  HOTEL_PHONE_TEL,
} from './bookingUtils';

const datePickerSlotProps = (error, helperText) => ({
  textField: { fullWidth: true, error: !!error, helperText },
});

function QuantityStepper({ value, max, onChange, label }) {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
      }}
    >
      <IconButton
        size="small"
        aria-label={`Remove one ${label}`}
        onClick={() => onChange(value - 1)}
        disabled={value <= 0}
      >
        <Remove fontSize="small" />
      </IconButton>
      <Typography sx={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }} aria-live="polite">
        {value}
      </Typography>
      <IconButton
        size="small"
        aria-label={`Add one ${label}`}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        color="primary"
      >
        <Add fontSize="small" />
      </IconButton>
    </Box>
  );
}

function RoomTypeCard({ group, quantity, onQuantityChange, nights }) {
  const info = roomTypeInfo(group.key);
  const max = Math.min(group.rooms.length, MAX_ROOMS_PER_TYPE);
  const selected = quantity > 0;

  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        borderRadius: 3,
        overflow: 'hidden',
        borderColor: selected ? 'primary.main' : 'divider',
        borderWidth: selected ? 2 : 1,
        transition: 'border-color .2s, box-shadow .2s',
        '&:hover': { boxShadow: 3 },
      }}
    >
      <CardMedia
        component="img"
        image={info.image}
        alt={info.name}
        sx={{
          width: { xs: '100%', sm: 220, lg: 280, xl: 320 },
          height: { xs: 180, sm: 'auto' },
          minHeight: { sm: 190 },
          objectFit: 'cover',
          flexShrink: 0,
        }}
      />
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1, p: { xs: 2, sm: 2.5 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Box>
            <Typography variant="h6" fontWeight={700} lineHeight={1.3}>
              {info.name}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5, color: 'text.secondary' }}>
              <PersonOutline fontSize="small" />
              <Typography variant="body2">Up to {group.capacity} guests per room</Typography>
            </Stack>
          </Box>
          {group.rooms.length <= 3 && (
            <Chip
              size="small"
              color="warning"
              variant="outlined"
              label={`Only ${group.rooms.length} left`}
            />
          )}
        </Box>

        {info.description && (
          <Typography variant="body2" color="text.secondary">
            {info.description}
          </Typography>
        )}

        <Stack direction="row" flexWrap="wrap" useFlexGap spacing={0.75}>
          {group.amenities.map((a) => (
            <Chip key={a} label={a} size="small" sx={{ bgcolor: '#F3EADB' }} />
          ))}
        </Stack>

        <Box
          sx={{
            mt: 'auto',
            pt: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={800} color="text.primary" component="span">
              {formatINR(group.price)}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="span">
              {' '}
              / night{group.priceVaries ? ' onwards' : ''}
            </Typography>
            {nights > 0 && (
              <Typography variant="caption" color="text.secondary" display="block">
                {formatINR(group.price * nights)} for {nights} night{nights > 1 ? 's' : ''}
              </Typography>
            )}
          </Box>
          {selected ? (
            <Stack direction="row" spacing={1.5} alignItems="center">
              <CheckCircleOutline color="primary" fontSize="small" />
              <QuantityStepper value={quantity} max={max} onChange={onQuantityChange} label={info.name} />
            </Stack>
          ) : (
            <Button variant="contained" onClick={() => onQuantityChange(1)} sx={{ px: 3 }}>
              Select
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

function StaySelection({
  stay,
  onStayChange,
  stayError,
  nights,
  status,
  groups,
  selection,
  onSelectionChange,
  onRetry,
  capacityWarning,
  showErrors,
}) {
  const minCheckOut = stay.checkIn ? addDaysYMD(stay.checkIn, 1) : addDaysYMD(todayYMD(), 1);
  const maxCheckOut = stay.checkIn ? addDaysYMD(stay.checkIn, MAX_NIGHTS) : undefined;

  const handleCheckIn = (date) => {
    const checkIn = toYMD(date);
    const next = { ...stay, checkIn };
    if (checkIn && (!stay.checkOut || stay.checkOut <= checkIn)) next.checkOut = addDaysYMD(checkIn, 1);
    onStayChange(next);
  };

  return (
    <Stack spacing={3}>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          When are you staying?
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <DatePicker
              label="Check-in"
              value={fromYMD(stay.checkIn)}
              onChange={handleCheckIn}
              minDate={fromYMD(todayYMD())}
              format="dd MMM yyyy"
              slotProps={datePickerSlotProps(showErrors && !stay.checkIn)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DatePicker
              label="Check-out"
              value={fromYMD(stay.checkOut)}
              onChange={(date) => onStayChange({ ...stay, checkOut: toYMD(date) })}
              minDate={fromYMD(minCheckOut)}
              maxDate={maxCheckOut ? fromYMD(maxCheckOut) : undefined}
              format="dd MMM yyyy"
              slotProps={datePickerSlotProps(showErrors && !stay.checkOut)}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              select
              fullWidth
              label="Adults"
              value={stay.adults}
              onChange={(e) => onStayChange({ ...stay, adults: Number(e.target.value) })}
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <MenuItem key={n} value={n}>
                  {n}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              select
              fullWidth
              label="Children"
              value={stay.children}
              onChange={(e) => onStayChange({ ...stay, children: Number(e.target.value) })}
            >
              {Array.from({ length: 9 }, (_, i) => i).map((n) => (
                <MenuItem key={n} value={n}>
                  {n}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        {stayError && stay.checkIn && stay.checkOut && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            {stayError}
          </Alert>
        )}
      </Paper>

      <Box>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
          Choose your rooms
        </Typography>

        {status === 'idle' && (
          <Alert severity="info">Select your check-in and check-out dates to see available rooms.</Alert>
        )}

        {status === 'loading' && (
          <Stack spacing={2}>
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} variant="rounded" height={190} sx={{ borderRadius: 3 }} />
            ))}
          </Stack>
        )}

        {status === 'error' && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" startIcon={<Refresh />} onClick={onRetry}>
                Retry
              </Button>
            }
          >
            We couldn't load room availability. Please check your connection and try again.
          </Alert>
        )}

        {status === 'done' && groups.length === 0 && (
          <Alert severity="warning">
            Sorry, no rooms are available for these dates. Try different dates or call us at{' '}
            <a href={HOTEL_PHONE_TEL}>{HOTEL_PHONE_DISPLAY}</a>.
          </Alert>
        )}

        {status === 'done' && groups.length > 0 && (
          <Stack spacing={2}>
            {groups.map((group) => (
              <RoomTypeCard
                key={group.key}
                group={group}
                nights={nights}
                quantity={selection[group.key] || 0}
                onQuantityChange={(q) => onSelectionChange(group.key, q)}
              />
            ))}
          </Stack>
        )}

        {capacityWarning && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            {capacityWarning}
          </Alert>
        )}
        {showErrors && status === 'done' && groups.length > 0 && Object.values(selection).every((q) => !q) && (
          <Alert className="booking-error" severity="error" sx={{ mt: 2 }}>
            Please select at least one room to continue.
          </Alert>
        )}
      </Box>
    </Stack>
  );
}

export default StaySelection;
