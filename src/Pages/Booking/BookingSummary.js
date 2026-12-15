import React from 'react';
import { Box, Divider, Paper, Stack, Typography } from '@mui/material';
import {
  CalendarMonthOutlined,
  PeopleAltOutlined,
  NightsStayOutlined,
} from '@mui/icons-material';
import { formatDate, formatINR, roomTypeInfo } from './bookingUtils';

const Row = ({ label, value, bold }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.5 }}>
    <Typography variant="body2" color={bold ? 'text.primary' : 'text.secondary'} fontWeight={bold ? 700 : 400}>
      {label}
    </Typography>
    <Typography variant="body2" fontWeight={bold ? 700 : 500} sx={{ textAlign: 'right' }}>
      {value}
    </Typography>
  </Box>
);

// Groups the assigned rooms by type for a compact price breakdown.
export const groupSelectedRooms = (rooms) => {
  const groups = {};
  rooms.forEach((room) => {
    const key = `${room.roomCategory}|${room.type}|${room.price}`;
    if (!groups[key]) groups[key] = { key: `${room.roomCategory}|${room.type}`, price: room.price, count: 0 };
    groups[key].count += 1;
  });
  return Object.values(groups);
};

function BookingSummary({ stay, nights, selectedRooms, total, children, compact = false }) {
  const guests = `${stay.adults} adult${stay.adults > 1 ? 's' : ''}${
    stay.children ? `, ${stay.children} child${stay.children > 1 ? 'ren' : ''}` : ''
  }`;
  const lines = groupSelectedRooms(selectedRooms);

  return (
    <Paper
      variant={compact ? 'elevation' : 'outlined'}
      elevation={0}
      sx={{ p: compact ? 0 : 3, borderRadius: 3, bgcolor: compact ? 'transparent' : 'background.paper' }}
    >
      {!compact && (
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Your stay
        </Typography>
      )}

      <Stack spacing={1.25} sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
          <CalendarMonthOutlined fontSize="small" color="action" sx={{ mt: 0.25 }} />
          <Box>
            <Typography variant="body2" fontWeight={600}>
              {stay.checkIn ? formatDate(stay.checkIn) : 'Select dates'}
              {stay.checkOut ? ` → ${formatDate(stay.checkOut)}` : ''}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <NightsStayOutlined fontSize="small" color="action" />
          <Typography variant="body2">
            {nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : '—'}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <PeopleAltOutlined fontSize="small" color="action" />
          <Typography variant="body2">{guests}</Typography>
        </Box>
      </Stack>

      <Divider sx={{ mb: 1.5 }} />

      {lines.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ py: 1 }}>
          No rooms selected yet.
        </Typography>
      ) : (
        lines.map((line) => (
          <Row
            key={`${line.key}-${line.price}`}
            label={`${line.count} × ${roomTypeInfo(line.key).name}`}
            value={
              <>
                {formatINR(line.price * line.count * nights)}
                <Typography component="span" variant="caption" color="text.secondary" display="block">
                  {formatINR(line.price)} × {nights} night{nights > 1 ? 's' : ''}
                  {line.count > 1 ? ` × ${line.count}` : ''}
                </Typography>
              </>
            }
          />
        ))
      )}

      <Divider sx={{ my: 1.5 }} />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Typography fontWeight={700}>Total</Typography>
        <Typography variant="h5" fontWeight={800} color="primary.main">
          {formatINR(total)}
        </Typography>
      </Box>
      <Typography variant="caption" color="text.secondary">
        Room tariff for the full stay.
      </Typography>

      {children && <Box sx={{ mt: 2 }}>{children}</Box>}
    </Paper>
  );
}

export default BookingSummary;
