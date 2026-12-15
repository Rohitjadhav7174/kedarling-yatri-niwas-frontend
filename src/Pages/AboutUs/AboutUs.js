import React from 'react';
import { Box, Grid, Paper, Stack, Typography } from '@mui/material';
import {
  VerifiedOutlined,
  TempleHinduOutlined,
  CleanHandsOutlined,
  SentimentSatisfiedAltOutlined,
} from '@mui/icons-material';
import PageHero from '../../Components/ui/PageHero';
import SectionHeading from '../../Components/ui/SectionHeading';
import CtaBand from '../../Components/ui/CtaBand';
import heroImage from '../../Assets/Rankala.png';
import storyImage from '../../Assets/Urban Harmony at Sunset (2).png';
import owner1 from '../../Assets/kushappa.jpg';
import owner2 from '../../Assets/rajaram.jpg';
import owner3 from '../../Assets/satyajeet.jpg';

const px = { xs: 2, sm: 3, md: 5 };

const VALUES = [
  { icon: <VerifiedOutlined />, title: 'Quality', text: 'Every detail is cared for, the way it has been since 1955.' },
  { icon: <TempleHinduOutlined />, title: 'Tradition', text: 'Rooted in Kolhapur’s culture, close to Shri Mahalaxmi Temple.' },
  { icon: <CleanHandsOutlined />, title: 'Hygiene', text: 'Clean, well-kept rooms are at the heart of what we do.' },
  { icon: <SentimentSatisfiedAltOutlined />, title: 'Guest satisfaction', text: 'Warm, helpful service for pilgrims, families and travellers.' },
];

const TEAM = [
  {
    name: 'Kushappa Khade',
    role: 'Founder',
    img: owner1,
    desc: 'The founder whose restless efforts made Kedarling Bakery a regional icon. His quality consciousness and dedication still inspire our motto today.',
  },
  {
    name: 'Rajaram Khade',
    role: 'Udyog Ratna awardee',
    img: owner2,
    desc: "Visionary leader behind Kedarling's expansion. Awarded 'Udyog Ratna' for his remarkable contribution to business and society in Kolhapur.",
  },
  {
    name: 'Satyajeet Khade',
    role: 'Known as Bhau Khade',
    img: owner3,
    desc: 'A tech-savvy leader with over 15 years of experience, actively involved in the Western India Bakery Association.',
  },
];

const AboutUs = () => (
  <Box sx={{ bgcolor: 'background.default' }}>
    <PageHero
      image={heroImage}
      title="About Us"
      subtitle="Where taste meets tradition. Serving Kolhapur with heart since 1955."
    />

    {/* Story */}
    <Box sx={{ px, py: { xs: 7, md: 11 } }}>
      <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
        <Grid item xs={12} md={6}>
          <SectionHeading align="left" overline="Our story" title="A Kolhapur legacy since 1955" sx={{ mb: 3 }} />
          <Typography color="text.secondary" sx={{ lineHeight: 1.85, mb: 2, fontSize: { md: '1.05rem' } }}>
            The credit for our success goes to <strong>Late H. B. P. Dattoba Kushappa Khade</strong>, who established
            Kedarling Bakery way back in 1955. With a home-based production unit and a single sales counter, he started a
            business that grew into a beloved Kolhapur institution.
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.85, mb: 2, fontSize: { md: '1.05rem' } }}>
            Over the years we have built an expanding market of products that people appreciate, prepared hygienically
            and with care. That same spirit of quality and hospitality now welcomes guests at Kedarling Yatri Nivas.
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.85, fontSize: { md: '1.05rem' } }}>
            Our tradition is for those looking to step away from the rush of city life. Surrounded by warmth and legacy,
            Kedarling offers the perfect place to stay in Kolhapur.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={storyImage}
            alt="Kedarling Yatri Nivas near Shri Mahalaxmi Temple"
            sx={{
              width: '100%',
              height: { xs: 280, sm: 380, lg: 480 },
              objectFit: 'cover',
              borderRadius: 4,
              boxShadow: '0 30px 60px rgba(42,30,26,0.15)',
              display: 'block',
            }}
          />
        </Grid>
      </Grid>
    </Box>

    {/* Values */}
    <Box sx={{ bgcolor: '#fff', px, py: { xs: 7, md: 10 } }}>
      <SectionHeading overline="What we stand for" title="Our values" subtitle="The small details make the difference." />
      <Grid container spacing={3}>
        {VALUES.map((v) => (
          <Grid item xs={12} sm={6} lg={3} key={v.title}>
            <Paper
              variant="outlined"
              sx={{
                p: 3.5,
                height: '100%',
                borderRadius: 4,
                textAlign: 'center',
                transition: 'all .3s',
                '&:hover': { borderColor: 'secondary.light', boxShadow: '0 16px 32px rgba(42,30,26,0.08)', transform: 'translateY(-4px)' },
              }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  mx: 'auto',
                  mb: 2,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'primary.main',
                  color: 'secondary.light',
                  '& svg': { fontSize: 30 },
                }}
              >
                {v.icon}
              </Box>
              <Typography variant="h6" gutterBottom>
                {v.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {v.text}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>

    {/* Team */}
    <Box sx={{ px, py: { xs: 7, md: 11 } }}>
      <SectionHeading overline="The family behind Kedarling" title="Meet the team" />
      <Grid container spacing={4} justifyContent="center">
        {TEAM.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.name}>
            <Paper
              variant="outlined"
              sx={{ borderRadius: 4, overflow: 'hidden', height: '100%', bgcolor: '#fff', textAlign: 'center' }}
            >
              <Box sx={{ height: 110, background: 'linear-gradient(120deg, #561320, #7A1C2A)' }} />
              <Box
                component="img"
                src={p.img}
                alt={p.name}
                sx={{
                  width: 132,
                  height: 132,
                  objectFit: 'cover',
                  borderRadius: '50%',
                  border: '5px solid #fff',
                  boxShadow: '0 10px 24px rgba(42,30,26,0.15)',
                  mt: '-66px',
                  display: 'block',
                  mx: 'auto',
                }}
              />
              <Stack spacing={0.5} sx={{ px: 3, pt: 2, pb: 3.5 }}>
                <Typography variant="h6">{p.name}</Typography>
                <Typography variant="overline" sx={{ color: 'secondary.dark', lineHeight: 1.6 }}>
                  {p.role}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ pt: 1 }}>
                  {p.desc}
                </Typography>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>

    <CtaBand />
  </Box>
);

export default AboutUs;
