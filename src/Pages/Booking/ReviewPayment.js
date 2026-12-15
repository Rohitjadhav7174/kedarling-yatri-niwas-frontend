import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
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
  ContentCopyOutlined,
  CheckCircleOutline,
  PhoneIphoneOutlined,
  VerifiedUserOutlined,
} from '@mui/icons-material';
import bankQRCode from '../../Assets/QR1.jpeg';
import { formatDate, formatINR, isMobileDevice, normalisePhone, UPI_ID, upiPayLink } from './bookingUtils';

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
    <Box
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={() => onSelect(value)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(value))}
      sx={{
        p: 2,
        borderRadius: 2,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        border: 2,
        borderColor: selected ? 'primary.main' : 'divider',
        bgcolor: selected ? 'rgba(122, 28, 42, 0.035)' : 'background.paper',
        transition: 'border-color .2s, background-color .2s',
        '&:hover': { borderColor: selected ? 'primary.main' : 'secondary.light' },
        '&:focus-visible': { outline: '2px solid', outlineColor: 'secondary.main', outlineOffset: 2 },
      }}
    >
      <Radio checked={selected} value={value} tabIndex={-1} inputProps={{ 'aria-label': title }} sx={{ p: 0.5 }} />
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          flexShrink: 0,
          display: 'grid',
          placeItems: 'center',
          bgcolor: selected ? 'primary.main' : '#F1EAE0',
          color: selected ? '#fff' : 'primary.main',
          transition: 'all .2s',
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography fontWeight={700}>{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </Box>
    </Box>
  );
}

const StepNumber = ({ n }) => (
  <Box
    sx={{
      width: 24,
      height: 24,
      borderRadius: '50%',
      bgcolor: 'primary.main',
      color: '#fff',
      fontSize: 13,
      fontWeight: 700,
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
    }}
  >
    {n}
  </Box>
);

const Note = ({ icon, children }) => (
  <Box
    sx={{
      mt: 2.5,
      display: 'flex',
      gap: 1.25,
      alignItems: 'flex-start',
      p: 1.5,
      borderRadius: 2,
      bgcolor: '#FBF6EC',
      border: 1,
      borderColor: '#EADBBE',
      color: 'text.primary',
    }}
  >
    <Box sx={{ color: 'secondary.dark', display: 'flex', mt: '1px' }}>{icon}</Box>
    <Typography variant="body2">{children}</Typography>
  </Box>
);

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
  const [copied, setCopied] = useState(false);
  const onPhone = isMobileDevice();

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = UPI_ID;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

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
        <Typography variant="h6" fontWeight={700}>
          How would you like to pay?
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Choose a payment option for {formatINR(total)}.
        </Typography>

        <Box
          role="radiogroup"
          aria-label="Payment method"
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}
        >
          <PaymentOption
            value="online"
            selected={payment.method === 'online'}
            onSelect={(m) => onPaymentChange({ ...payment, method: m })}
            icon={<QrCode2Outlined fontSize="small" />}
            title="Pay now via UPI"
            subtitle="Google Pay, PhonePe, Paytm or any UPI app"
          />
          <PaymentOption
            value="cash"
            selected={payment.method === 'cash'}
            onSelect={(m) => onPaymentChange({ ...payment, method: m })}
            icon={<StorefrontOutlined fontSize="small" />}
            title="Pay at hotel"
            subtitle="Pay at the front desk when you check in"
          />
        </Box>

        {payment.method === 'online' && (
          <Box
            sx={{
              mt: 3,
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              bgcolor: '#FBF8F3',
              border: 1,
              borderColor: 'divider',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '240px 1fr' },
              gap: { xs: 3, md: 4 },
              alignItems: 'start',
            }}
          >
            {/* QR code (shown after the pay button on phones, where scanning your own screen is awkward) */}
            <Box sx={{ textAlign: 'center', order: { xs: onPhone ? 2 : 0, md: 0 } }}>
              <Box
                sx={{
                  bgcolor: '#fff',
                  borderRadius: 3,
                  p: 1.5,
                  border: 1,
                  borderColor: 'divider',
                  boxShadow: '0 6px 20px rgba(42, 30, 26, 0.06)',
                  maxWidth: 240,
                  mx: 'auto',
                }}
              >
                <Box
                  component="img"
                  src={bankQRCode}
                  alt="UPI payment QR code"
                  sx={{ width: '100%', display: 'block', borderRadius: 1.5 }}
                />
              </Box>
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1.25 }}>
                Scan with any UPI app
              </Typography>
              <Button
                size="small"
                startIcon={copied ? <CheckCircleOutline fontSize="small" /> : <ContentCopyOutlined fontSize="small" />}
                onClick={copyUpiId}
                sx={{ mt: 0.5, fontSize: 12.5 }}
              >
                {copied ? 'UPI ID copied' : `Copy UPI ID`}
              </Button>
            </Box>

            {/* Amount and steps */}
            <Box>
              <Typography variant="overline" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                Amount to pay
              </Typography>
              <Typography
                sx={{
                  fontFamily: 'Inter, sans-serif',
                  fontVariantNumeric: 'lining-nums tabular-nums',
                  fontSize: { xs: '2rem', sm: '2.25rem' },
                  fontWeight: 800,
                  color: 'primary.main',
                  lineHeight: 1.15,
                  mb: 2,
                }}
              >
                {formatINR(total)}
              </Typography>

              {onPhone && (
                <Button
                  fullWidth
                  variant="contained"
                  color="secondary"
                  size="large"
                  href={upiPayLink(total, 'Room booking')}
                  startIcon={<PhoneIphoneOutlined />}
                  sx={{ mb: 2.5 }}
                >
                  Pay {formatINR(total)} with UPI app
                </Button>
              )}

              <Stack spacing={1.25} sx={{ mb: 2.5 }}>
                {[
                  onPhone ? 'Pay using the button above or scan the QR code.' : `Scan the QR code and pay ${formatINR(total)}.`,
                  'Take a screenshot of the successful payment.',
                  'Upload the screenshot below.',
                ].map((text, i) => (
                  <Stack key={text} direction="row" spacing={1.25} alignItems="center">
                    <StepNumber n={i + 1} />
                    <Typography variant="body2">{text}</Typography>
                  </Stack>
                ))}
              </Stack>

              {!payment.proof ? (
                <Box
                  component="label"
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 0.5,
                    py: 2.5,
                    px: 2,
                    borderRadius: 2,
                    border: '2px dashed',
                    borderColor: err('proof') ? 'error.main' : 'secondary.light',
                    bgcolor: '#fff',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'border-color .2s, background-color .2s',
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'rgba(122, 28, 42, 0.02)' },
                  }}
                >
                  <CloudUploadOutlined color="primary" />
                  <Typography fontWeight={700} color="primary.main">
                    Upload payment screenshot
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    JPG, PNG or PDF · up to 4 MB
                  </Typography>
                  <input hidden type="file" accept="image/*,application/pdf" onChange={handleFile} />
                </Box>
              ) : (
                <Box
                  sx={{
                    p: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    borderRadius: 2,
                    bgcolor: '#fff',
                    border: 1,
                    borderColor: 'success.light',
                  }}
                >
                  {preview ? (
                    <Box
                      component="img"
                      src={preview}
                      alt="Payment screenshot"
                      sx={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 1.5 }}
                    />
                  ) : (
                    <CloudUploadOutlined color="action" />
                  )}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {payment.proof.name}
                    </Typography>
                    <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <CheckCircleOutline sx={{ fontSize: 14 }} /> Ready to submit
                    </Typography>
                  </Box>
                  <IconButton aria-label="Remove screenshot" onClick={() => onPaymentChange({ ...payment, proof: null })}>
                    <DeleteOutline />
                  </IconButton>
                </Box>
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
        )}

        {payment.method === 'online' && (
          <Note icon={<VerifiedUserOutlined fontSize="small" />}>
            Our team verifies every payment. Your booking is confirmed once the payment is checked.
          </Note>
        )}

        {payment.method === 'cash' && (
          <Note icon={<StorefrontOutlined fontSize="small" />}>
            Your rooms will be reserved. Please pay <strong>{formatINR(total)}</strong> at the front desk at check-in
            and carry a valid photo ID.
          </Note>
        )}
      </Paper>

      <Paper
        variant="outlined"
        sx={{
          px: { xs: 1.5, sm: 2.5 },
          py: 1,
          borderRadius: 3,
          borderColor: err('agreed') ? 'error.main' : 'divider',
        }}
      >
        <FormControlLabel
          control={<Checkbox checked={agreed} onChange={(e) => onAgreedChange(e.target.checked)} />}
          label={<Typography variant="body2">I confirm that the booking details above are correct.</Typography>}
        />
        {err('agreed') && (
          <Typography className="booking-error" variant="caption" color="error" display="block" sx={{ pb: 1, pl: 4 }}>
            {err('agreed')}
          </Typography>
        )}
      </Paper>
    </Stack>
  );
}

export default ReviewPayment;
