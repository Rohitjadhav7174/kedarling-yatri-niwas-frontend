import React, { useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Grid, IconButton, Stack, Typography } from '@mui/material';
import {
  HistoryEduOutlined,
  TempleHinduOutlined,
  BedOutlined,
  QrCode2Outlined,
  ArrowForward,
  East,
  West,
} from '@mui/icons-material';
import SectionHeading from '../../Components/ui/SectionHeading';
import { ATTRACTIONS } from '../../data/attractions';
import { BOOKING_CLOSED } from '../../bookingConfig';
import { serif } from '../../Theme';
import hotelExterior from './home.png';

const sectionPx = { xs: 2.5, sm: 4, md: 6, lg: 8 };
const sectionPy = { xs: 9, md: 14 };

// ---------------------------------------------------------------- Highlights
const HIGHLIGHTS = [
  { icon: HistoryEduOutlined, title: 'Since 1955', text: 'A trusted Kolhapur name for generations' },
  { icon: TempleHinduOutlined, title: 'Near Mahalaxmi Temple', text: 'Tarabai Road, opp. Babujamal Darga' },
  { icon: BedOutlined, title: 'Rooms for every need', text: 'Suites, AC, Non-AC and budget rooms' },
  { icon: QrCode2Outlined, title: 'Easy booking', text: 'Book online, pay by UPI or at the hotel' },
];

export function Highlights() {
  return (
    <Box sx={{ px: sectionPx, pt: { xs: 7, md: 10 }, pb: { xs: 2, md: 4 } }}>
      <Grid container>
        {HIGHLIGHTS.map((h, i) => {
          const Icon = h.icon;
          return (
            <Grid
              item
              xs={6}
              md={3}
              key={h.title}
              sx={{
                textAlign: 'center',
                px: { xs: 1.5, md: 3 },
                py: { xs: 2.5, md: 1 },
                borderLeft: { md: i === 0 ? 0 : '1px solid' },
                borderColor: { md: 'divider' },
              }}
            >
              <Icon sx={{ fontSize: 38, color: 'secondary.main', mb: 1.5 }} />
              <Typography sx={{ fontFamily: serif, fontSize: { xs: '1.3rem', md: '1.55rem' }, fontWeight: 600, lineHeight: 1.2, mb: 0.75 }}>
                {h.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {h.text}
              </Typography>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

// ---------------------------------------------------------------- Welcome
export function Welcome() {
  const years = new Date().getFullYear() - 1955;
  return (
    <Box sx={{ px: sectionPx, py: sectionPy }}>
      <Grid container spacing={{ xs: 7, md: 10 }} alignItems="center">
        <Grid item xs={12} md={6}>
          <Box sx={{ position: 'relative', ml: { xs: 2, md: 3 }, mt: { xs: 2, md: 3 } }}>
            <Box
              aria-hidden
              sx={{ position: 'absolute', top: { xs: -16, md: -24 }, left: { xs: -16, md: -24 }, right: { xs: 16, md: 24 }, bottom: { xs: 16, md: 24 }, border: '1px solid', borderColor: 'secondary.main' }}
            />
            <Box
              component="img"
              src={hotelExterior}
              alt="Kedarling Yatri Nivas building"
              sx={{ position: 'relative', width: '100%', height: { xs: 300, sm: 420, lg: 520 }, objectFit: 'cover', display: 'block' }}
            />
            <Box
              sx={{
                position: 'absolute',
                right: { xs: -8, md: -28 },
                bottom: { xs: -24, md: -32 },
                bgcolor: 'primary.main',
                color: '#fff',
                px: { xs: 3, md: 4 },
                py: { xs: 2.25, md: 3 },
                textAlign: 'center',
                boxShadow: '0 20px 40px rgba(107,15,26,0.35)',
              }}
            >
              <Typography sx={{ fontFamily: serif, fontSize: { xs: 40, md: 52 }, lineHeight: 1, color: 'secondary.light', fontWeight: 600 }}>
                {years}+
              </Typography>
              <Typography sx={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', mt: 1 }}>Years of service</Typography>
            </Box>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <SectionHeading align="left" overline="Welcome" title="A home near the Goddess" sx={{ mb: 4 }} />
          <Typography color="text.secondary" sx={{ fontSize: { md: '1.08rem' }, lineHeight: 1.9, mb: 2.5 }}>
            The Shri Mahalaxmi Temple of Kolhapur is one of the Shakti Peethas listed in various puranas of Hinduism, and
            Kedarling Yatri Nivas sits close to this sacred landmark.
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: { md: '1.08rem' }, lineHeight: 1.9, mb: 5 }}>
            Since 1955 we have been a cornerstone of Kolhapur’s hospitality. Our heritage spans generations, built on
            quality, tradition and an unwavering commitment to hygiene and guest satisfaction.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={RouterLink} to="/rooms-card" variant="contained" size="large">
              Explore rooms
            </Button>
            <Button component={RouterLink} to="/about-us" variant="outlined" size="large">
              Our story
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

// ---------------------------------------------------------------- Rooms
const ROOM_SHOWCASE = [
  { name: 'Suite – AC', image: '/uploads/Suite8.jpeg', guests: 4, text: 'Spacious air-conditioned suite with a sofa seating area and mini bar.', amenities: ['AC', 'TV', 'WiFi', 'Mini bar'] },
  { name: 'Suite – Non-AC', image: '/uploads/Suite6.jpeg', guests: 4, text: 'Spacious suite with a sofa seating area and mini bar, cooled by fan.', amenities: ['Fan', 'TV', 'WiFi', 'Mini bar'] },
  { name: 'Standard – AC', image: '/uploads/g1.jpeg', guests: 2, text: 'Comfortable air-conditioned room with attached bathroom.', amenities: ['AC', 'TV', 'WiFi'] },
  { name: 'Standard – Non-AC', image: '/uploads/g3.jpeg', guests: 2, text: 'Comfortable room with attached bathroom, cooled by fan.', amenities: ['Fan', 'TV'] },
  { name: 'General Room', image: '/uploads/g4.jpeg', guests: 4, text: 'Budget-friendly room for groups and families, with shared bathroom.', amenities: ['Fan', 'Shared bathroom'] },
];

function RoomCard({ room }) {
  return (
    <Box
      component={RouterLink}
      to="/rooms-card"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        bgcolor: '#fff',
        color: 'inherit',
        textDecoration: 'none',
        boxShadow: '0 1px 0 rgba(34,26,23,0.06)',
        transition: 'box-shadow .4s',
        '&:hover': { boxShadow: '0 24px 50px rgba(34,26,23,0.12)' },
        '&:hover img': { transform: 'scale(1.06)' },
        '&:hover .more': { gap: 1.5 },
      }}
    >
      <Box sx={{ overflow: 'hidden', aspectRatio: '4 / 3' }}>
        <Box component="img" src={room.image} alt={room.name} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform .8s' }} />
      </Box>
      <Box sx={{ p: { xs: 3, md: 3.5 }, flex: 1, display: 'flex', flexDirection: 'column', textAlign: 'center' }}>
        <Typography sx={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'secondary.dark', mb: 1 }}>
          Up to {room.guests} guests
        </Typography>
        <Typography sx={{ fontFamily: serif, fontSize: { xs: '1.7rem', md: '1.9rem' }, fontWeight: 600, lineHeight: 1.15, mb: 1.5 }}>
          {room.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {room.text}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.primary', letterSpacing: '0.04em', mb: 3 }}>
          {room.amenities.join('  ·  ')}
        </Typography>
        <Box
          className="more"
          sx={{
            mt: 'auto',
            mx: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            color: 'primary.main',
            fontSize: 12.5,
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            borderBottom: '1px solid',
            borderColor: 'secondary.main',
            pb: 0.5,
            transition: 'gap .3s',
          }}
        >
          {BOOKING_CLOSED ? 'View details' : 'Check rates'} <ArrowForward sx={{ fontSize: 16 }} />
        </Box>
      </Box>
    </Box>
  );
}

export function RoomShowcase() {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const step = card ? card.getBoundingClientRect().width + 32 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const arrow = {
    width: 52,
    height: 52,
    border: '1px solid',
    borderColor: 'secondary.main',
    color: 'primary.main',
    borderRadius: 0,
    '&:hover': { bgcolor: 'primary.main', color: '#fff', borderColor: 'primary.main' },
  };

  return (
    <Box sx={{ bgcolor: 'background.default', py: sectionPy, borderTop: 1, borderColor: 'divider' }}>
      <Box sx={{ px: sectionPx }}>
        <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'center', md: 'flex-end' }} justifyContent="space-between" spacing={3} sx={{ mb: { xs: 5, md: 7 } }}>
          <SectionHeading
            align="left"
            overline="Accommodation"
            title="Rooms & Suites"
            subtitle="From spacious suites to budget-friendly rooms, choose the stay that suits you."
            sx={{ mb: 0, textAlign: { xs: 'center', md: 'left' }, '& > div': { justifyContent: { xs: 'center', md: 'flex-start' } }, '& p': { mx: { xs: 'auto', md: 0 } } }}
          />
          <Stack direction="row" spacing={1.5} sx={{ flexShrink: 0 }}>
            <IconButton aria-label="Previous rooms" onClick={() => scroll(-1)} sx={arrow}>
              <West fontSize="small" />
            </IconButton>
            <IconButton aria-label="Next rooms" onClick={() => scroll(1)} sx={arrow}>
              <East fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Box>

      <Box
        ref={track}
        sx={{
          display: 'grid',
          gridAutoFlow: 'column',
          gridAutoColumns: { xs: '82%', sm: '46%', md: 'calc((100% - 2 * 32px) / 3)', xl: 'calc((100% - 3 * 32px) / 4)' },
          gap: '32px',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollPaddingInline: { xs: 20, sm: 32, md: 48, lg: 64 },
          px: sectionPx,
          pb: 1,
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          '& > *': { scrollSnapAlign: 'start' },
        }}
      >
        {ROOM_SHOWCASE.map((room) => (
          <Box key={room.name} data-card>
            <RoomCard room={room} />
          </Box>
        ))}
      </Box>

      <Box sx={{ textAlign: 'center', mt: { xs: 5, md: 7 } }}>
        <Button component={RouterLink} to="/rooms-card" variant="contained" size="large">
          {BOOKING_CLOSED ? 'View all rooms' : 'Check availability'}
        </Button>
      </Box>
    </Box>
  );
}

// ---------------------------------------------------------------- Attractions
export function AttractionCard({ item, height = 320, onClick }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        position: 'relative',
        height,
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        color: '#fff',
        '& img': { transition: 'transform 1s' },
        '&:hover img': { transform: 'scale(1.07)' },
        '&:hover .desc': { maxHeight: 120, opacity: 1 },
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 14,
          border: '1px solid rgba(255,255,255,0)',
          transition: 'border-color .5s',
          pointerEvents: 'none',
        },
        '&:hover::after': { borderColor: 'rgba(224,190,115,0.7)' },
      }}
    >
      <Box component="img" src={item.image} alt={item.title} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(30,10,14,0.88) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          p: { xs: 3, md: 3.5 },
        }}
      >
        <Typography sx={{ fontFamily: serif, fontSize: { xs: 26, md: 30 }, fontWeight: 600, lineHeight: 1.1 }}>{item.title}</Typography>
        <Typography
          className="desc"
          sx={{
            fontSize: 14.5,
                        color: 'rgba(255,255,255,0.88)',
            mt: 0.75,
            maxHeight: { xs: 120, md: 0 },
            opacity: { xs: 1, md: 0 },
            overflow: 'hidden',
            transition: 'max-height .5s, opacity .5s',
          }}
        >
          {item.description}
        </Typography>
      </Box>
    </Box>
  );
}

export function Attractions() {
  return (
    <Box sx={{ px: sectionPx, py: sectionPy, bgcolor: '#fff' }}>
      <SectionHeading
        overline="Discover Kolhapur"
        title="Nearby Attractions"
        subtitle="Stay close to the city’s most loved temples, lakes and heritage sites."
      />
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {ATTRACTIONS.map((a, i) => (
          <Grid item xs={12} sm={6} md={i < 2 ? 6 : 3} key={a.title}>
            <AttractionCard item={a} height={{ xs: 280, md: i < 2 ? 440 : 320 }} />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ textAlign: 'center', mt: { xs: 5, md: 7 } }}>
        <Button component={RouterLink} to="/Gallery" variant="outlined" size="large">
          View gallery
        </Button>
      </Box>
    </Box>
  );
}
