import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  IconButton,
  Paper,
  Radio,
  Stack,
  Typography,
} from '@mui/material';
import {
  QrCode2Outlined,
  StorefrontOutlined,
  CloudUploadOutlined,
  DeleteOutline,
  EditOutlined,
} from '@mui/icons-material';
import bankQRCode from '../../Assets/QR1.jpeg';
import { formatDate, formatINR, normalisePhone } from './bookingUtils';

export const validatePayment = (payment, agreed) => {
  const errors = {};
  if (payment.method === 'online') {
    if (!payment.proof) errors.proof = 'Please upload a screenshot of your UPI payment.';
    if (!payment.paid) errors.paid = 'Please confirm that you have completed the payment.';
  }
  if (!agreed) errors.agreed = 'Please confirm your booking details are correct.';
  return errors;
};

// Shrink large photos so the upload stays under the server's 4 MB limit.
const compressImage = (file) =>
  new Promise((resolve) => {
    if (!file.type.startsWith('image/') || file.size < 1024 * 1024) return resolve(file);
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob(
        (blob) =>
          resolve(blob ? new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : file),
        'image/jpeg',
        0.8
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });

const Section = ({ title, onEdit, children }) => (
  <Box sx={{ py: 2, '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' } }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
      <Typography variant="subtitle2" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.6 }}>
        {title}
      </Typography>
      {onEdit && (
        <Button size="small" startIcon={<EditOutlined fontSize="small" />} onClick={onEdit}>
          Edit
        </Button>
      )}
    </Box>
    {children}
  </Box>
);

function PaymentOption({ value, selected, onSelect, icon, title, subtitle }) {
  return (
    <Paper
      variant="outlined"
      onClick={() => onSelect(value)}
      sx={{
        p: 2,
        borderRadius: 2,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        height: '100%',
        borderColor: selected ? 'primary.main' : 'divider',
        borderWidth: selected ? 2 : 1,
        bgcolor: selected ? 'rgba(25, 118, 210, 0.04)' : 'background.paper',
      }}
    >
      <Radio checked={selected} value={value} inputProps={{ 'aria-label': title }} sx={{ p: 0.5 }} />
      {icon}
      <Box>
        <Typography fontWeight={700}>{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </Box>
    </Paper>
  );
}

function ReviewPayment({
  stay,
  nights,
  guest,
  rooms,
  total,
  payment,
  onPaymentChange,
  agreed,
  onAgreedChange,
  errors,
  showErrors,
  onEditStep,
}) {
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!payment.proof || !payment.proof.type?.startsWith('image/')) {
      setPreview('');
      return undefined;
    }
    const url = URL.createObjectURL(payment.proof);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [payment.proof]);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const compressed = await compressImage(file);
    onPaymentChange({ ...payment, proof: compressed });
  };

  const err = (k) => (showErrors ? errors[k] : undefined);

  return (
    <Stack spacing={3}>
      <Paper variant="outlined" sx={{ px: { xs: 2, sm: 3 }, py: 1, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={700} sx={{ pt: 1.5 }}>
          Review your booking
        </Typography>
        <Section title="Stay" onEdit={() => onEditStep(0)}>
          <Typography fontWeight={600}>
            {formatDate(stay.checkIn)} → {formatDate(stay.checkOut)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {nights} night{nights > 1 ? 's' : ''} · {stay.adults} adult{stay.adults > 1 ? 's' : ''}
            {stay.children ? ` · ${stay.children} child${stay.children > 1 ? 'ren' : ''}` : ''} · {rooms.length} room
            {rooms.length > 1 ? 's' : ''}
          </Typography>
        </Section>
        <Section title="Guest" onEdit={() => onEditStep(1)}>
          <Typography fontWeight={600}>{guest.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            +91 {normalisePhone(guest.phone)}
            {guest.email ? ` · ${guest.email}` : ''}
          </Typography>
          {guest.specialRequests && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontStyle: 'italic' }}>
              “{guest.specialRequests}”
            </Typography>
          )}
        </Section>
      </Paper>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
          How would you like to pay?
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <PaymentOption
              value="online"
              selected={payment.method === 'online'}
              onSelect={(m) => onPaymentChange({ ...payment, method: m })}
              icon={<QrCode2Outlined color="primary" />}
              title="Pay now via UPI"
              subtitle="Google Pay, PhonePe, Paytm or any UPI app"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <PaymentOption
              value="cash"
              selected={payment.method === 'cash'}
              onSelect={(m) => onPaymentChange({ ...payment, method: m })}
              icon={<StorefrontOutlined color="primary" />}
              title="Pay at hotel"
              subtitle="Pay at the front desk when you check in"
            />
          </Grid>
        </Grid>

        {payment.method === 'online' && (
          <Box sx={{ mt: 3 }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '5fr 7fr' },
                gap: 3,
                alignItems: 'start',
              }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <Box
                  component="img"
                  src={bankQRCode}
                  alt="UPI payment QR code"
                  sx={{
                    width: '100%',
                    maxWidth: 220,
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: 1,
                    bgcolor: '#fff',
                  }}
                />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Scan with any UPI app
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Amount to pay
                </Typography>
                <Typography variant="h4" fontWeight={800} color="primary.main" sx={{ mb: 2 }}>
                  {formatINR(total)}
                </Typography>
                <Box component="ol" sx={{ pl: 2.5, m: 0, mb: 2, '& li': { mb: 0.5 } }}>
                  <Typography component="li" variant="body2">
                    Scan the QR code and pay {formatINR(total)}.
                  </Typography>
                  <Typography component="li" variant="body2">
                    Take a screenshot of the successful payment.
                  </Typography>
                  <Typography component="li" variant="body2">
                    Upload the screenshot below.
                  </Typography>
                </Box>

                {!payment.proof ? (
                  <Button
                    component="label"
                    variant="outlined"
                    fullWidth
                    startIcon={<CloudUploadOutlined />}
                    color={err('proof') ? 'error' : 'primary'}
                    sx={{ py: 2, borderStyle: 'dashed', borderWidth: 2, '&:hover': { borderWidth: 2, borderStyle: 'dashed' } }}
                  >
                    Upload payment screenshot
                    <input hidden type="file" accept="image/*,application/pdf" onChange={handleFile} />
                  </Button>
                ) : (
                  <Paper variant="outlined" sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 1.5, borderRadius: 2 }}>
                    {preview ? (
                      <Box component="img" src={preview} alt="Payment screenshot" sx={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 1 }} />
                    ) : (
                      <CloudUploadOutlined color="action" />
                    )}
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={600} noWrap>
                        {payment.proof.name}
                      </Typography>
                      <Typography variant="caption" color="success.main">
                        Ready to submit
                      </Typography>
                    </Box>
                    <IconButton aria-label="Remove screenshot" onClick={() => onPaymentChange({ ...payment, proof: null })}>
                      <DeleteOutline />
                    </IconButton>
                  </Paper>
                )}
                {err('proof') && (
                  <Typography className="booking-error" variant="caption" color="error" display="block" sx={{ mt: 0.5 }}>
                    {err('proof')}
                  </Typography>
                )}

                <FormControlLabel
                  sx={{ mt: 1.5 }}
                  control={
                    <Checkbox
                      checked={payment.paid}
                      onChange={(e) => onPaymentChange({ ...payment, paid: e.target.checked })}
                    />
                  }
                  label={<Typography variant="body2">I have paid {formatINR(total)} via UPI</Typography>}
                />
                {err('paid') && (
                  <Typography className="booking-error" variant="caption" color="error" display="block">
                    {err('paid')}
                  </Typography>
                )}
              </Box>
            </Box>
            <Alert severity="info" sx={{ mt: 2 }}>
              Our team verifies every payment. Your booking is confirmed once the payment is checked.
            </Alert>
          </Box>
        )}

        {payment.method === 'cash' && (
          <Alert severity="info" sx={{ mt: 3 }}>
            Your rooms will be reserved. Please pay {formatINR(total)} at the front desk at check-in and carry a valid
            photo ID.
          </Alert>
        )}
      </Paper>

      <Box>
        <FormControlLabel
          control={<Checkbox checked={agreed} onChange={(e) => onAgreedChange(e.target.checked)} />}
          label={
            <Typography variant="body2">
              I confirm that the booking details above are correct.
            </Typography>
          }
        />
        {err('agreed') && (
          <Typography className="booking-error" variant="caption" color="error" display="block">
            {err('agreed')}
          </Typography>
        )}
      </Box>
    </Stack>
  );
}

export default ReviewPayment;
