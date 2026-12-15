import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Breadcrumbs, Link, Typography } from '@mui/material';
import { NavigateNext } from '@mui/icons-material';

// Banner at the top of inner pages: photo, title, short intro and breadcrumb.
function PageHero({ image, title, subtitle, crumb }) {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: 280, md: 380 },
        display: 'flex',
        alignItems: 'flex-end',
        color: '#fff',
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(42,14,20,0.35) 0%, rgba(42,14,20,0.55) 55%, rgba(42,14,20,0.85) 100%)',
        },
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', px: { xs: 2, sm: 3, md: 5 }, pb: { xs: 4, md: 6 }, pt: 10 }}>
        <Breadcrumbs
          separator={<NavigateNext fontSize="small" sx={{ color: 'rgba(255,255,255,0.6)' }} />}
          sx={{ mb: 1.5, '& .MuiBreadcrumbs-li': { fontSize: 14 } }}
        >
          <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            Home
          </Link>
          <Typography sx={{ color: 'secondary.light', fontSize: 14, fontWeight: 600 }}>{crumb || title}</Typography>
        </Breadcrumbs>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3.4rem' }, color: '#fff' }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ mt: 1.5, maxWidth: 640, fontSize: { xs: '1rem', md: '1.15rem' }, color: 'rgba(255,255,255,0.88)' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

export default PageHero;
