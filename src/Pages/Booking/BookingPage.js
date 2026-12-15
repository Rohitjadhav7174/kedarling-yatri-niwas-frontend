import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  Paper,
  Step,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { ArrowBack, ArrowForward, ExpandMore, EventBusyOutlined } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

import Header from '../../Components/Layout/Header';
import Footer from '../../Components/Layout/Footer';
import { BOOKING_CLOSED, BOOKING_CLOSED_MESSAGE } from '../../bookingConfig';
import StaySelection from './StaySelection';
import GuestDetails, { validateGuest } from './GuestDetails';
import ReviewPayment, { validatePayment } from './ReviewPayment';
import BookingSummary from './BookingSummary';
import BookingConfirmation from './BookingConfirmation';
import {
  addDaysYMD,
  API_BASE_URL,
  formatINR,
  HOTEL_PHONE_DISPLAY,
  HOTEL_PHONE_TEL,
  nightsBetween,
  normalisePhone,
  ROOM_TYPE_INFO,
  roomGroupKey,
  todayYMD,
  toYMD,
  validateStay,
  bookingWhatsappLink,
  openPendingWindow,
} from './bookingUtils';

const STEPS = ['Select rooms', 'Guest details', 'Review & pay'];
const GROUP_ORDER = Object.keys(ROOM_TYPE_INFO);

// Read the stay from the home-page search (?checkIn=…) or from a "Book Now" on the rooms page.
function useInitialStay() {
  const location = useLocation();
  return useMemo(() => {
    const params = new URLSearchParams(location.search);
    const state = location.state || {};
    let checkIn = toYMD(params.get('checkIn') || state.checkInDate || '');
    let checkOut = toYMD(params.get('checkOut') || state.checkOutDate || '');
    if (checkIn && checkIn < todayYMD()) checkIn = '';
    if (!checkIn) checkIn = todayYMD();
    if (!checkOut || checkOut <= checkIn) checkOut = addDaysYMD(checkIn, 1);
    const adults = Math.min(12, Math.max(1, parseInt(params.get('adults'), 10) || 2));
    const children = Math.min(8, Math.max(0, parseInt(params.get('children'), 10) || 0));
    return {
      stay: { checkIn, checkOut, adults, children },
      preselectRoom: state.selectedRoom || null,
    };
    // Only on first render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

const groupRooms = (rooms) => {
  const map = {};
  rooms.forEach((room) => {
    const key = roomGroupKey(room);
    if (!map[key]) map[key] = { key, rooms: [] };
    map[key].rooms.push(room);
  });
  return Object.values(map)
    .map((g) => {
      const sorted = [...g.rooms].sort((a, b) => a.price - b.price || b.capacity - a.capacity);
      const prices = sorted.map((r) => r.price);
      return {
        ...g,
        rooms: sorted,
        price: Math.min(...prices),
        priceVaries: Math.min(...prices) !== Math.max(...prices),
        capacity: Math.max(...sorted.map((r) => r.capacity || 2)),
        amenities: sorted[0].amenities || [],
      };
    })
    .sort((a, b) => {
      const ia = GROUP_ORDER.indexOf(a.key);
      const ib = GROUP_ORDER.indexOf(b.key);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
};

function ClosedNotice() {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, sm: 6 }, borderRadius: 3, textAlign: 'center', maxWidth: 640, mx: 'auto' }}>
      <EventBusyOutlined color="error" sx={{ fontSize: 56 }} />
      <Typography variant="h5" fontWeight={800} sx={{ mt: 1 }}>
        Bookings Full
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>
        {BOOKING_CLOSED_MESSAGE}
      </Typography>
      <Button variant="outlined" sx={{ mt: 3 }} href={HOTEL_PHONE_TEL}>
        Call {HOTEL_PHONE_DISPLAY}
      </Button>
    </Paper>
  );
}

function BookingPage() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const initial = useInitialStay();

  const [step, setStep] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [stay, setStay] = useState(initial.stay);
  const [availability, setAvailability] = useState({ status: 'idle', rooms: [] });
  const [reloadKey, setReloadKey] = useState(0);
  const [selection, setSelection] = useState({});
  const preselect = useRef(initial.preselectRoom);
  const [guest, setGuest] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    arrivalTime: '',
    specialRequests: '',
  });
  const [payment, setPayment] = useState({ method: 'online', proof: null, paid: false });
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [booking, setBooking] = useState(null);
  const topRef = useRef(null);

  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const stayError = validateStay(stay);
  const datesValid = !!stay.checkIn && !!stay.checkOut && !validateStay({ ...stay, adults: 1 });

  // Fetch availability whenever the dates change.
  useEffect(() => {
    if (BOOKING_CLOSED || !datesValid) {
      setAvailability({ status: 'idle', rooms: [] });
      return undefined;
    }
    const controller = new AbortController();
    setAvailability((a) => ({ ...a, status: 'loading' }));
    axios
      .get(`${API_BASE_URL}/api/rooms/available`, {
        params: { checkIn: stay.checkIn, checkOut: stay.checkOut },
        signal: controller.signal,
      })
      .then((res) => setAvailability({ status: 'done', rooms: Array.isArray(res.data) ? res.data : [] }))
      .catch((err) => {
        if (!axios.isCancel(err)) setAvailability({ status: 'error', rooms: [] });
      });
    return () => controller.abort();
  }, [stay.checkIn, stay.checkOut, datesValid, reloadKey]);

  const groups = useMemo(() => groupRooms(availability.rooms), [availability.rooms]);

  // Keep the selection within what is actually available.
  useEffect(() => {
    if (availability.status !== 'done') return;
    setSelection((prev) => {
      const next = {};
      groups.forEach((g) => {
        if (prev[g.key]) next[g.key] = Math.min(prev[g.key], g.rooms.length);
      });
      const wanted = preselect.current;
      if (wanted) {
        const g = groups.find((gr) => gr.rooms.some((r) => r.roomNumber === wanted.roomNumber));
        if (g && !next[g.key]) next[g.key] = 1;
        preselect.current = null;
      }
      return next;
    });
  }, [groups, availability.status]);

  const selectedRooms = useMemo(
    () => groups.flatMap((g) => g.rooms.slice(0, selection[g.key] || 0)),
    [groups, selection]
  );
  const total = selectedRooms.reduce((sum, r) => sum + r.price * nights, 0);
  const capacity = selectedRooms.reduce((sum, r) => sum + (r.capacity || 2), 0);
  const guestsCount = stay.adults + stay.children;
  const capacityWarning =
    selectedRooms.length > 0 && guestsCount > capacity
      ? `Your selected room${selectedRooms.length > 1 ? 's' : ''} can accommodate up to ${capacity} guests, but you are ${guestsCount}. Consider adding another room.`
      : '';

  const guestErrors = validateGuest(guest);
  const paymentErrors = validatePayment(payment, agreed);

  const goTo = useCallback((next) => {
    setStep(next);
    setShowErrors(false);
    setSubmitError('');
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const submitBooking = async () => {
    setSubmitting(true);
    setSubmitError('');
    const waWindow = openPendingWindow();
    try {
      const formData = new FormData();
      formData.append('customerName', guest.name.trim());
      formData.append('customerPhone', `+91${normalisePhone(guest.phone)}`);
      formData.append('customerEmail', guest.email.trim());
      formData.append('customerAddress', guest.address.trim());
      formData.append('roomType', selectedRooms[0].type);
      formData.append(
        'selectedRooms',
        JSON.stringify(selectedRooms.map((r) => ({ roomNumber: r.roomNumber, price: r.price })))
      );
      formData.append('checkInDate', stay.checkIn);
      formData.append('checkOutDate', stay.checkOut);
      formData.append('adults', String(stay.adults));
      formData.append('children', String(stay.children));
      if (guest.arrivalTime) {
        const [h, m] = guest.arrivalTime.split(':').map(Number);
        const arrival = new Date(`${stay.checkIn}T00:00:00`);
        arrival.setHours(h, m, 0, 0);
        formData.append('arrivalTime', arrival.toISOString());
      }
      formData.append('specialRequests', guest.specialRequests.trim());
      formData.append('paymentMethod', payment.method);
      formData.append('totalAmount', String(total));
      if (payment.method === 'online' && payment.proof) formData.append('paymentProof', payment.proof);

      const res = await axios.post(`${API_BASE_URL}/api/bookings`, formData);
      const saved = {
        id: res.data._id,
        emailSent: res.data.emailSent,
        total: res.data.totalAmount ?? total,
        nights,
        stay,
        guest,
        rooms: selectedRooms,
        paymentMethod: payment.method,
      };
      // Send the booking details to the hotel on WhatsApp automatically (guest only taps Send).
      let whatsappOpened = false;
      if (waWindow && !waWindow.closed) {
        try {
          waWindow.location.href = bookingWhatsappLink(saved);
          whatsappOpened = true;
        } catch (e) {
          whatsappOpened = false;
        }
      }
      setBooking({ ...saved, whatsappOpened });
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      if (waWindow && !waWindow.closed) waWindow.close();
      const message = error.response?.data?.message || error.response?.data?.error;
      if (error.response?.status === 409) {
        setSubmitError(message || 'Some of the selected rooms were just booked by someone else. Please choose again.');
        setStep(0);
        setReloadKey((k) => k + 1);
      } else {
        setSubmitError(
          `We couldn't complete your booking${message ? ` (${message})` : ''}. Please try again or call ${HOTEL_PHONE_DISPLAY}.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Show validation messages and bring the first one into view.
  const revealErrors = () => {
    setShowErrors(true);
    setTimeout(() => {
      const el = document.querySelector('.Mui-error, .booking-error');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  };

  const handleContinue = () => {
    if (step === 0) {
      if (stayError || availability.status !== 'done' || selectedRooms.length === 0) {
        revealErrors();
        return;
      }
      goTo(1);
    } else if (step === 1) {
      if (Object.keys(guestErrors).length) {
        revealErrors();
        return;
      }
      goTo(2);
    } else if (step === 2) {
      if (Object.keys(paymentErrors).length) {
        revealErrors();
        return;
      }
      submitBooking();
    }
  };

  const changeSelection = (key, qty) => setSelection((s) => ({ ...s, [key]: Math.max(0, qty) }));

  const summary = (
    <BookingSummary stay={stay} nights={nights} selectedRooms={selectedRooms} total={total} compact={!isDesktop} />
  );

  const continueLabel =
    step === 2 ? (submitting ? 'Confirming…' : `Confirm booking · ${formatINR(total)}`) : 'Continue';

  const continueButton = (
    <Button
      variant="contained"
      size="large"
      fullWidth={isDesktop}
      onClick={handleContinue}
      disabled={submitting}
      endIcon={submitting ? <CircularProgress size={18} color="inherit" /> : step < 2 ? <ArrowForward /> : null}
      sx={{ px: { xs: 2.5, sm: 4 }, py: 1.25, fontWeight: 700, whiteSpace: 'nowrap' }}
    >
      {continueLabel}
    </Button>
  );

  let content;
  if (BOOKING_CLOSED) {
    content = <ClosedNotice />;
  } else if (booking) {
    content = <BookingConfirmation booking={booking} />;
  } else {
    content = (
      <Grid container spacing={{ xs: 2, md: 4 }} alignItems="flex-start">
        <Grid item xs={12} md={8} xl={9}>
          {!isDesktop && selectedRooms.length > 0 && (
            <Accordion disableGutters variant="outlined" sx={{ borderRadius: 3, mb: 2, '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight={700} sx={{ flex: 1 }}>
                  Booking summary
                </Typography>
                <Typography fontWeight={800} color="primary.main" sx={{ mr: 1 }}>
                  {formatINR(total)}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>{summary}</AccordionDetails>
            </Accordion>
          )}

          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setSubmitError('')}>
              {submitError}
            </Alert>
          )}

          {step === 0 && (
            <StaySelection
              stay={stay}
              onStayChange={setStay}
              stayError={stayError}
              nights={nights}
              status={availability.status}
              groups={groups}
              selection={selection}
              onSelectionChange={changeSelection}
              onRetry={() => setReloadKey((k) => k + 1)}
              capacityWarning={capacityWarning}
              showErrors={showErrors}
            />
          )}
          {step === 1 && (
            <GuestDetails guest={guest} onChange={setGuest} errors={guestErrors} showErrors={showErrors} />
          )}
          {step === 2 && (
            <ReviewPayment
              stay={stay}
              nights={nights}
              guest={guest}
              rooms={selectedRooms}
              total={total}
              payment={payment}
              onPaymentChange={setPayment}
              agreed={agreed}
              onAgreedChange={setAgreed}
              errors={paymentErrors}
              showErrors={showErrors}
              onEditStep={goTo}
            />
          )}

          {/* Navigation: sticks to the bottom of the screen on phones.
              On desktop the Continue button sits under the total in the sidebar. */}
          {(!isDesktop || step > 0) && (
          <Paper
            elevation={isDesktop ? 0 : 8}
            sx={{
              position: { xs: 'sticky', md: 'static' },
              bottom: 0,
              zIndex: 5,
              mt: 3,
              mx: { xs: -2, sm: -3, md: 0 },
              px: { xs: 2, sm: 3, md: 0 },
              py: { xs: 1.5, md: 0 },
              bgcolor: { xs: 'background.paper', md: 'transparent' },
              borderRadius: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            {step > 0 ? (
              <Button
                onClick={() => goTo(step - 1)}
                startIcon={<ArrowBack />}
                disabled={submitting}
                sx={{ minWidth: 0 }}
              >
                Back
              </Button>
            ) : (
              !isDesktop && (
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Total
                  </Typography>
                  <Typography fontWeight={800}>{formatINR(total)}</Typography>
                </Box>
              )
            )}
            <Box sx={{ flex: 1 }} />
            {!isDesktop && continueButton}
          </Paper>
          )}
        </Grid>

        {isDesktop && (
          <Grid item md={4} xl={3} sx={{ position: 'sticky', top: 88 }}>
            <BookingSummary stay={stay} nights={nights} selectedRooms={selectedRooms} total={total}>
              {continueButton}
            </BookingSummary>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2, px: 1, '& a': { color: 'primary.main', fontWeight: 600 } }}>
              Need help? Call <a href={HOTEL_PHONE_TEL}>{HOTEL_PHONE_DISPLAY}</a>
            </Typography>
          </Grid>
        )}
      </Grid>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Header />
      <Box sx={{ bgcolor: 'background.default', minHeight: '80vh', pb: { xs: 4, md: 8 } }}>
        <Box ref={topRef} sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider', mb: { xs: 2, md: 4 }, scrollMarginTop: 72 }}>
          <Container maxWidth={false} sx={{ py: { xs: 2.5, md: 4 }, px: { xs: 2, sm: 3, md: 5 } }}>
            <Typography variant="overline" color="secondary.dark">
              Kedarling Yatri Nivas · Kolhapur
            </Typography>
            <Typography variant="h4" component="h1" sx={{ fontSize: { xs: '1.75rem', md: '2.4rem' } }}>
              {booking ? 'Booking received' : 'Book your stay'}
            </Typography>
            {!BOOKING_CLOSED && !booking && (
              <Stepper activeStep={step} alternativeLabel sx={{ mt: 3, maxWidth: 640, '& .MuiStepLabel-label': { fontSize: { xs: '0.75rem', sm: '0.875rem' } } }}>
                {STEPS.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            )}
          </Container>
        </Box>
        <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 5 } }}>
          {content}
        </Container>
      </Box>
      <Footer />
    </LocalizationProvider>
  );
}

export default BookingPage;
