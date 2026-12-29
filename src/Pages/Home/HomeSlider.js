import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, IconButton, InputBase, MenuItem, Select, Typography } from '@mui/material';
import { KeyboardArrowLeft, KeyboardArrowRight, KeyboardArrowDown } from '@mui/icons-material';
import { BOOKING_CLOSED, BOOKING_CLOSED_LABEL } from '../../bookingConfig';
import { Ornament } from '../../Components/ui/SectionHeading';
import HomeImg from './home.png';
import Rankala from '../../Assets/Rankala.png';
import Mahalaxmi from '../../Assets/Urban Harmony at Sunset (2).png';

const SLIDES = [
  {
    image: HomeImg,
    overline: 'Kolhapur · Since 1955',
    title: 'Kedarling Yatri Nivas',
    text: 'Warm hospitality and comfortable rooms, steps away from Shri Mahalaxmi Temple.',
  },
  {
    image: Mahalaxmi,
    overline: 'In the heart of the city',
    title: 'Stay close to the Goddess',
    text: 'Begin your darshan early and return to a calm, clean room after a long day.',
  },
  {
    image: Rankala,
    overline: 'Discover Kolhapur',
    title: 'Temples, lakes & heritage',
    text: 'Rankala Lake, New Palace and Jyotiba are all a short drive from our door.',
  },
];

const todayYmd = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

// One labelled cell of the booking bar
function Field({ label, children, last }) {
  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        px: { xs: 2, md: 3 },
        py: { xs: 1.5, md: 2.25 },
        borderRight: { md: last ? 0 : '1px solid' },
        borderBottom: { xs: '1px solid', md: 0 },
        borderColor: { xs: 'divider', md: 'divider' },
      }}
    >
      <Typography sx={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'secondary.dark', mb: 0.5 }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

const inputSx = {
  width: '100%',
  fontSize: '1.05rem',
  color: 'text.primary',
  '& input': { p: 0, height: 28, cursor: 'pointer' },
  '&.Mui-disabled input, &.Mui-disabled': { WebkitTextFillColor: 'rgba(34,26,23,0.45)', cursor: 'not-allowed' },
};

function GuestSelect({ value, onChange, options }) {
  return (
    <Select
      value={value}
      onChange={onChange}
      disabled={BOOKING_CLOSED}
      variant="standard"
      disableUnderline
      IconComponent={KeyboardArrowDown}
      sx={{ ...inputSx, '& .MuiSelect-select': { p: 0, height: 28, display: 'flex', alignItems: 'center' } }}
    >
      {options.map(([v, l]) => (
        <MenuItem key={v} value={v}>
          {l}
        </MenuItem>
      ))}
    </Select>
  );
}

function BookingBar() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ checkIn: '', checkOut: '', adults: '2', children: '0' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (BOOKING_CLOSED) return;
    const params = new URLSearchParams();
    if (form.checkIn) params.set('checkIn', form.checkIn);
    if (form.checkOut) params.set('checkOut', form.checkOut);
    params.set('adults', form.adults);
    params.set('children', form.children);
    navigate(`/HotelBookingForm?${params.toString()}`);
  };

  return (
    <Box
      sx={{
        bgcolor: '#fff',
        boxShadow: '0 24px 60px rgba(30,10,14,0.25)',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'stretch',
        borderTop: '3px solid',
        borderColor: 'secondary.main',
      }}
    >
      <Box sx={{ display: 'flex', flex: { md: 2 }, flexDirection: { xs: 'row', md: 'row' } }}>
        <Field label="Check in">
          <InputBase type="date" value={form.checkIn} onChange={set('checkIn')} disabled={BOOKING_CLOSED} inputProps={{ min: todayYmd() }} sx={inputSx} />
        </Field>
        <Field label="Check out">
          <InputBase type="date" value={form.checkOut} onChange={set('checkOut')} disabled={BOOKING_CLOSED} inputProps={{ min: form.checkIn || todayYmd() }} sx={inputSx} />
        </Field>
      </Box>
      <Box sx={{ display: 'flex', flex: { md: 1.4 } }}>
        <Field label="Adults">
          <GuestSelect value={form.adults} onChange={set('adults')} options={[['1', '1 Adult'], ['2', '2 Adults'], ['3', '3 Adults'], ['4', '4 Adults'], ['5', '5+ Adults']]} />
        </Field>
        <Field label="Children" last>
          <GuestSelect value={form.children} onChange={set('children')} options={[['0', 'None'], ['1', '1 Child'], ['2', '2 Children'], ['3', '3 Children'], ['4', '4+ Children']]} />
        </Field>
      </Box>
      <Button
        onClick={submit}
        disabled={BOOKING_CLOSED}
        variant="contained"
        sx={{
          flex: { md: '0 0 230px' },
          borderRadius: 0,
          minHeight: { xs: 56, md: 'auto' },
          fontSize: '0.82rem',
          '&.Mui-disabled': { bgcolor: '#4A0A12', color: 'rgba(255,255,255,0.85)' },
        }}
      >
        {BOOKING_CLOSED ? BOOKING_CLOSED_LABEL : 'Check availability'}
      </Button>
    </Box>
  );
}

const arrowSx = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 4,
  color: '#fff',
  width: 52,
  height: 52,
  border: '1px solid rgba(255,255,255,0.45)',
  display: { xs: 'none', md: 'inline-flex' },
  '&:hover': { bgcolor: 'rgba(255,255,255,0.12)', borderColor: '#fff' },
};

const HomeSlider = () => {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return undefined;
    const t = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [auto]);

  const go = (i) => {
    setCurrent((i + SLIDES.length) % SLIDES.length);
    setAuto(false);
  };

  return (
    <Box sx={{ position: 'relative', bgcolor: 'background.default', pb: { xs: 1, md: 0 } }}>
      <Box
        sx={{
          position: 'relative',
          height: { xs: '78svh', md: 'calc(100vh - 104px)' },
          minHeight: { xs: 520, md: 620 },
          overflow: 'hidden',
        }}
      >
        {SLIDES.map((s, i) => (
          <Box
            key={s.title}
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url("${s.image}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: i === current ? 1 : 0,
              transform: i === current ? 'scale(1.04)' : 'scale(1)',
              transition: 'opacity 1.2s ease, transform 7s ease',
            }}
          />
        ))}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(30,10,14,0.6) 0%, rgba(30,10,14,0.45) 45%, rgba(30,10,14,0.8) 100%)',
          }}
        />

        <Box
          sx={{
            position: 'relative',
            zIndex: 3,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            color: '#fff',
            px: 3,
            pb: { md: 12 },
          }}
        >
          {SLIDES.map((s, i) => (
            <Box
              key={s.title}
              sx={{ display: i === current ? 'block' : 'none', maxWidth: 1100, animation: 'heroIn 1s ease-out' }}
            >
              <Typography variant="overline" sx={{ color: 'secondary.light', fontSize: { xs: 12, md: 13 }, display: 'block', mb: 2 }}>
                {s.overline}
              </Typography>
              <Typography
                variant="h1"
                sx={{ color: '#fff', fontSize: { xs: '3rem', sm: '4rem', md: '4.8rem', lg: '5.6rem' }, fontWeight: 500, lineHeight: 1.02 }}
              >
                {s.title}
              </Typography>
              <Ornament light sx={{ my: 3 }} />
              <Typography sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, fontWeight: 300, color: 'rgba(255,255,255,0.9)', maxWidth: 620, mx: 'auto' }}>
                {s.text}
              </Typography>
            </Box>
          ))}
        </Box>

        <IconButton aria-label="Previous slide" onClick={() => go(current - 1)} sx={{ ...arrowSx, left: 32 }}>
          <KeyboardArrowLeft />
        </IconButton>
        <IconButton aria-label="Next slide" onClick={() => go(current + 1)} sx={{ ...arrowSx, right: 32 }}>
          <KeyboardArrowRight />
        </IconButton>

        <Box
          sx={{
            position: 'absolute',
            zIndex: 4,
            left: '50%',
            transform: 'translateX(-50%)',
            bottom: { xs: 64, md: 150 },
            display: 'flex',
            gap: 1.25,
          }}
        >
          {SLIDES.map((s, i) => (
            <Box
              key={s.title}
              role="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => go(i)}
              sx={{
                width: i === current ? 36 : 14,
                height: 2,
                bgcolor: i === current ? 'secondary.light' : 'rgba(255,255,255,0.55)',
                cursor: 'pointer',
                transition: 'all .3s',
              }}
            />
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          position: { xs: 'relative', md: 'absolute' },
          zIndex: 5,
          left: { md: '50%' },
          transform: { md: 'translateX(-50%)' },
          bottom: { md: 48 },
          width: { xs: 'auto', md: 'min(1180px, calc(100% - 80px))' },
          mx: { xs: 2, sm: 3, md: 0 },
          mt: { xs: -5, md: 0 },
        }}
      >
        <BookingBar />
      </Box>

      <style>{`
        @keyframes heroIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Box>
  );
};

export default HomeSlider;
