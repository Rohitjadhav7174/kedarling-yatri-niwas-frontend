import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Card, CardContent, Chip, Grid, Stack, Typography } from '@mui/material';
import {
  HistoryEduOutlined,
  TempleHinduOutlined,
  BedOutlined,
  QrCode2Outlined,
  PersonOutline,
  ArrowForward,
} from '@mui/icons-material';
import SectionHeading from '../../Components/ui/SectionHeading';
import { ATTRACTIONS } from '../../data/attractions';
import { BOOKING_CLOSED } from '../../bookingConfig';
import hotelExterior from './home.png';

const sectionPx = { xs: 2, sm: 3, md: 5 };

// ---------------------------------------------------------------- Highlights
const HIGHLIGHTS = [
  { icon: <HistoryEduOutlined />, title: 'Since 1955', text: 'A trusted Kolhapur name for generations' },
  { icon: <TempleHinduOutlined />, title: 'Near Mahalaxmi Temple', text: 'Tarabai Road, opp. Babujamal Darga' },
  { icon: <BedOutlined />, title: 'Rooms for every need', text: 'Suites, AC, Non-AC and budget rooms' },
  { icon: <QrCode2Outlined />, title: 'Easy booking', text: 'Book online, pay via UPI or at the hotel' },
];

export function Highlights() {
  return (
    <Box sx={{ bgcolor: '#fff', borderBottom: 1, borderColor: 'divider', px: sectionPx, py: { xs: 3, md: 4 } }}>
      <Grid container spacing={{ xs: 2.5, md: 3 }}>
        {HIGHLIGHTS.map((h) => (
          <Grid item xs={12} sm={6} lg={3} key={h.title}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  flexShrink: 0,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: '#F6EEE0',
                  color: 'primary.main',
                  border: '1px solid #EADBBE',
                }}
              >
                {h.icon}
              </Box>
              <Box>
                <Typography fontWeight={700}>{h.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {h.text}
                </Typography>
              </Box>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// ---------------------------------------------------------------- Welcome
export function Welcome() {
  return (
    <Box sx={{ px: sectionPx, py: { xs: 7, md: 11 } }}>
      <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
        <Grid item xs={12} md={6}>
          <Box sx={{ position: 'relative', pr: { md: 4 }, pb: { xs: 3, md: 4 } }}>
            <Box
              component="img"
              src={hotelExterior}
              alt="Kedarling Yatri Nivas building"
              sx={{
                width: '100%',
                height: { xs: 280, sm: 380, lg: 460 },
                objectFit: 'cover',
                borderRadius: 4,
                boxShadow: '0 30px 60px rgba(42,30,26,0.15)',
                display: 'block',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                right: { xs: 16, md: 0 },
                bottom: 0,
                bgcolor: 'primary.main',
                color: '#fff',
                borderRadius: 3,
                px: { xs: 2.5, md: 3.5 },
                py: { xs: 2, md: 2.5 },
                boxShadow: '0 16px 32px rgba(122,28,42,0.35)',
                textAlign: 'center',
              }}
            >
              <Typography sx={{ fontFamily: '"Playfair Display", serif', fontSize: { xs: 30, md: 40 }, lineHeight: 1, color: 'secondary.light' }}>
                1955
              </Typography>
              <Typography sx={{ fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', mt: 0.75 }}>
                Serving since
              </Typography>
            </Box>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <SectionHeading align="left" overline="Welcome" title="Welcome to Kedarling Yatri Nivas" sx={{ mb: 3 }} />
          <Typography color="text.secondary" sx={{ fontSize: { md: '1.05rem' }, lineHeight: 1.85, mb: 2 }}>
            The Shri Mahalaxmi Temple of Kolhapur is one of the Shakti Peethas listed in various puranas of Hinduism,
            and our hotel is located close to this sacred landmark.
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: { md: '1.05rem' }, lineHeight: 1.85, mb: 4 }}>
            Since 1955, we have been a cornerstone of Kolhapur’s hospitality. Our heritage spans generations, built on
            quality, tradition and an unwavering commitment to hygiene and guest satisfaction.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button component={RouterLink} to="/rooms-card" variant="contained" size="large" endIcon={<ArrowForward />}>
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
  {
    name: 'Suite – AC',
    image: '/uploads/Suite8.jpeg',
    guests: 4,
    text: 'Spacious air-conditioned suite with a sofa seating area and mini bar.',
    amenities: ['AC', 'TV', 'WiFi', 'Mini Bar'],
  },
  {
    name: 'Suite – Non-AC',
    image: '/uploads/Suite6.jpeg',
    guests: 4,
    text: 'Spacious suite with a sofa seating area and mini bar, cooled by fan.',
    amenities: ['Fan', 'TV', 'WiFi', 'Mini Bar'],
  },
  {
    name: 'Standard – AC',
    image: '/uploads/g1.jpeg',
    guests: 2,
    text: 'Comfortable air-conditioned room with attached bathroom.',
    amenities: ['AC', 'TV', 'WiFi'],
  },
  {
    name: 'Standard – Non-AC',
    image: '/uploads/g3.jpeg',
    guests: 2,
    text: 'Comfortable room with attached bathroom, cooled by fan.',
    amenities: ['Fan', 'TV'],
  },
  {
    name: 'General Room',
    image: '/uploads/g4.jpeg',
    guests: 4,
    text: 'Budget-friendly room for groups and families, with shared bathroom.',
    amenities: ['Fan', 'Shared Bathroom'],
  },
];

export function RoomShowcase() {
  return (
    <Box sx={{ bgcolor: '#fff', px: sectionPx, py: { xs: 7, md: 11 } }}>
      <SectionHeading
        overline="Accommodation"
        title="Rooms & Suites"
        subtitle="From spacious suites to budget-friendly rooms — choose the stay that suits you."
      />
      <Grid container spacing={3} justifyContent="center">
        {ROOM_SHOWCASE.map((room) => (
          <Grid item xs={12} sm={6} md={4} xl={2.4} key={room.name}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                border: 1,
                borderColor: 'divider',
                boxShadow: 'none',
                '&:hover': { boxShadow: '0 20px 40px rgba(42,30,26,0.12)', transform: 'translateY(-4px)' },
                '&:hover img': { transform: 'scale(1.06)' },
              }}
            >
              <Box sx={{ overflow: 'hidden', height: 220 }}>
                <Box
                  component="img"
                  src={room.image}
                  alt={room.name}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .6s', display: 'block' }}
                />
              </Box>
              <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1.25, p: 2.5 }}>
                <Typography variant="h6">{room.name}</Typography>
                <Stack direction="row" spacing={0.75} alignItems="center" sx={{ color: 'text.secondary' }}>
                  <PersonOutline fontSize="small" />
                  <Typography variant="body2">Up to {room.guests} guests</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {room.text}
                </Typography>
                <Stack direction="row" flexWrap="wrap" useFlexGap spacing={0.75}>
                  {room.amenities.map((a) => (
                    <Chip key={a} label={a} size="small" sx={{ bgcolor: '#F1EAE0' }} />
                  ))}
                </Stack>
                <Box sx={{ mt: 'auto', pt: 1 }}>
                  <Button
                    component={RouterLink}
                    to="/rooms-card"
                    fullWidth
                    variant="outlined"
                    endIcon={<ArrowForward />}
                  >
                    {BOOKING_CLOSED ? 'View details' : 'Check rates'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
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
        borderRadius: 4,
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        color: '#fff',
        '& img': { transition: 'transform .8s' },
        '&:hover img': { transform: 'scale(1.07)' },
        '&:hover .desc': { maxHeight: 120, opacity: 1 },
      }}
    >
      <Box component="img" src={item.image} alt={item.title} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(42,14,20,0.88) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          p: { xs: 2.5, md: 3 },
        }}
      >
        <Typography sx={{ fontFamily: '"Playfair Display", serif', fontSize: { xs: 22, md: 26 }, fontWeight: 600 }}>
          {item.title}
        </Typography>
        <Typography
          className="desc"
          sx={{
            fontSize: 14.5,
            color: 'rgba(255,255,255,0.85)',
            mt: 0.75,
            maxHeight: { xs: 120, md: 0 },
            opacity: { xs: 1, md: 0 },
            overflow: 'hidden',
            transition: 'max-height .4s, opacity .4s',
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
    <Box sx={{ px: sectionPx, py: { xs: 7, md: 11 } }}>
      <SectionHeading
        overline="Discover Kolhapur"
        title="Nearby Attractions"
        subtitle="Stay close to the city’s most loved temples, lakes and heritage sites."
      />
      <Grid container spacing={3}>
        {ATTRACTIONS.map((a, i) => (
          <Grid item xs={12} sm={6} md={i < 2 ? 6 : 3} key={a.title}>
            <AttractionCard item={a} height={{ xs: 260, md: i < 2 ? 380 : 300 }} />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Button component={RouterLink} to="/Gallery" variant="outlined" size="large" endIcon={<ArrowForward />}>
          View gallery
        </Button>
      </Box>
    </Box>
  );
}
