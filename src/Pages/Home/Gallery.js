import React, { useCallback, useEffect, useState } from 'react';
import { Box, Dialog, Grid, IconButton, Tab, Tabs, Typography } from '@mui/material';
import { Close, ChevronLeft, ChevronRight, ZoomInOutlined } from '@mui/icons-material';
import Layout from '../../Components/Layout/Layout';
import PageHero from '../../Components/ui/PageHero';
import SectionHeading from '../../Components/ui/SectionHeading';
import CtaBand from '../../Components/ui/CtaBand';
import { AttractionCard } from './HomeSections';
import { ATTRACTIONS, HOTEL_PHOTOS } from '../../data/attractions';
import heroImage from '../../Assets/palace.jpeg';

const px = { xs: 2, sm: 3, md: 5 };

function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null;
  const item = open ? items[index] : null;
  const go = useCallback((d) => onChange((index + d + items.length) % items.length), [index, items.length, onChange]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const navBtn = { position: 'absolute', top: '50%', transform: 'translateY(-50%)', color: '#fff', bgcolor: 'rgba(0,0,0,0.4)', '&:hover': { bgcolor: 'rgba(0,0,0,0.6)' } };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth PaperProps={{ sx: { bgcolor: '#111', borderRadius: 3, overflow: 'hidden' } }}>
      {item && (
        <Box sx={{ position: 'relative' }}>
          <Box component="img" src={item.src || item.image} alt={item.title} sx={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', display: 'block' }} />
          <Typography sx={{ color: '#fff', px: 2.5, py: 1.5, fontWeight: 600 }}>
            {item.title} <Box component="span" sx={{ color: 'rgba(255,255,255,0.5)', fontWeight: 400 }}>· {index + 1} / {items.length}</Box>
          </Typography>
          <IconButton aria-label="Close" onClick={onClose} sx={{ ...navBtn, top: 12, right: 12, transform: 'none' }}>
            <Close />
          </IconButton>
          <IconButton aria-label="Previous photo" onClick={() => go(-1)} sx={{ ...navBtn, left: 12 }}>
            <ChevronLeft />
          </IconButton>
          <IconButton aria-label="Next photo" onClick={() => go(1)} sx={{ ...navBtn, right: 12 }}>
            <ChevronRight />
          </IconButton>
        </Box>
      )}
    </Dialog>
  );
}

function PhotoTile({ photo, onClick }) {
  return (
    <Box
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Open photo: ${photo.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      sx={{
        position: 'relative',
        height: '100%',
        borderRadius: 3,
        overflow: 'hidden',
        cursor: 'zoom-in',
        '& img': { transition: 'transform .7s' },
        '&:hover img': { transform: 'scale(1.06)' },
        '&:hover .overlay, &:focus-visible .overlay': { opacity: 1 },
      }}
    >
      <Box component="img" src={photo.src} alt={photo.title} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      <Box
        className="overlay"
        sx={{
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(42,14,20,0.55)',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          opacity: 0,
          transition: 'opacity .3s',
        }}
      >
        <ZoomInOutlined />
        <Typography fontWeight={600}>{photo.title}</Typography>
      </Box>
    </Box>
  );
}

const Gallery = () => {
  const [tab, setTab] = useState(0);
  const [lightbox, setLightbox] = useState({ items: HOTEL_PHOTOS, index: null });

  return (
    <Layout>
      <PageHero
        image={heroImage}
        title="Gallery"
        subtitle="A look inside our rooms, and the temples, lakes and palaces waiting for you in Kolhapur."
      />

      <Box sx={{ px, pt: { xs: 5, md: 7 }, pb: { xs: 7, md: 10 }, bgcolor: 'background.default' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: { xs: 4, md: 6 } }}>
          <Tabs
            value={tab}
            onChange={(e, v) => setTab(v)}
            sx={{
              bgcolor: '#fff',
              borderRadius: 999,
              p: 0.5,
              border: 1,
              borderColor: 'divider',
              minHeight: 0,
              '& .MuiTabs-indicator': { display: 'none' },
              '& .MuiTab-root': { borderRadius: 999, minHeight: 0, py: 1.25, px: { xs: 2.5, sm: 4 }, textTransform: 'none', fontWeight: 600 },
              '& .Mui-selected': { bgcolor: 'primary.main', color: '#fff !important' },
            }}
          >
            <Tab label="Our Hotel" />
            <Tab label="Explore Kolhapur" />
          </Tabs>
        </Box>

        {tab === 0 && (
          <>
            <SectionHeading overline="Kedarling Yatri Nivas" title="Our rooms & suites" subtitle="Click any photo to view it larger." />
            <Box
              sx={{
                display: 'grid',
                gap: 2,
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                gridAutoRows: { xs: 240, md: 230 },
                gridAutoFlow: 'dense',
              }}
            >
              {HOTEL_PHOTOS.map((photo, i) => (
                <Box
                  key={photo.src}
                  sx={{ gridColumn: { md: i % 5 === 0 ? 'span 2' : 'auto' }, gridRow: { md: i % 5 === 0 ? 'span 2' : 'auto' } }}
                >
                  <PhotoTile photo={photo} onClick={() => setLightbox({ items: HOTEL_PHOTOS, index: i })} />
                </Box>
              ))}
            </Box>
          </>
        )}

        {tab === 1 && (
          <>
            <SectionHeading
              overline="Discover Kolhapur"
              title="Explore local attractions"
              subtitle="Famous temples, lakes, forts and palaces within easy reach of the hotel."
            />
            <Grid container spacing={3}>
              {ATTRACTIONS.map((a, i) => (
                <Grid item xs={12} sm={6} lg={4} key={a.title}>
                  <AttractionCard
                    item={a}
                    height={{ xs: 260, md: 340 }}
                    onClick={() => setLightbox({ items: ATTRACTIONS, index: i })}
                  />
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Box>

      <CtaBand />

      <Lightbox
        items={lightbox.items}
        index={lightbox.index}
        onClose={() => setLightbox((l) => ({ ...l, index: null }))}
        onChange={(i) => setLightbox((l) => ({ ...l, index: i }))}
      />
    </Layout>
  );
};

export default Gallery;
