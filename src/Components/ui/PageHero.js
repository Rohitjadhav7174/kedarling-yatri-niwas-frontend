import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Breadcrumbs, Link, Typography } from '@mui/material';
import { Ornament } from './SectionHeading';

// Banner at the top of inner pages: photo, centred title, short intro and breadcrumb.
function PageHero({ image, title, subtitle, crumb }) {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: 320, md: 460 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#fff',
        backgroundImage: `url("${image}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(30,10,14,0.55) 0%, rgba(30,10,14,0.45) 45%, rgba(30,10,14,0.8) 100%)',
        },
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', maxWidth: 820, px: 3, py: { xs: 7, md: 9 } }}>
        <Breadcrumbs
          separator={<Box component="span" sx={{ color: 'secondary.light', mx: 0.5 }}>/</Box>}
          sx={{
            mb: 2,
            '& .MuiBreadcrumbs-ol': { justifyContent: 'center' },
            '& .MuiBreadcrumbs-li': { fontSize: 12.5, letterSpacing: '0.22em', textTransform: 'uppercase' },
          }}
        >
          <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            Home
          </Link>
          <Typography sx={{ color: 'secondary.light', fontSize: 'inherit', letterSpacing: 'inherit' }}>{crumb || title}</Typography>
        </Breadcrumbs>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', md: '4.4rem' }, color: '#fff', fontWeight: 500 }}>
          {title}
        </Typography>
        <Ornament light sx={{ mt: 2.5, mb: subtitle ? 2.5 : 0 }} />
        {subtitle && (
          <Typography sx={{ mx: 'auto', maxWidth: 640, fontSize: { xs: '1rem', md: '1.15rem' }, fontWeight: 300, color: 'rgba(255,255,255,0.9)' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

export default PageHero;
