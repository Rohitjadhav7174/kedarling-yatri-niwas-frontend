import React from 'react';
import { Box, Typography } from '@mui/material';

function SectionHeading({ overline, title, subtitle, align = 'center', light = false, sx }) {
  const centered = align === 'center';
  return (
    <Box sx={{ textAlign: align, mb: { xs: 4, md: 6 }, maxWidth: centered ? 760 : 'none', mx: centered ? 'auto' : 0, ...sx }}>
      {overline && (
        <Typography variant="overline" sx={{ color: light ? 'secondary.light' : 'secondary.dark', display: 'block', mb: 1 }}>
          {overline}
        </Typography>
      )}
      <Typography
        variant="h2"
        component="h2"
        sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' }, color: light ? '#fff' : 'text.primary', mb: subtitle ? 1.5 : 0 }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          width: 56,
          height: 3,
          bgcolor: 'secondary.main',
          borderRadius: 2,
          mt: 2,
          mb: subtitle ? 2 : 0,
          mx: centered ? 'auto' : 0,
        }}
      />
      {subtitle && (
        <Typography sx={{ color: light ? 'rgba(255,255,255,0.8)' : 'text.secondary', fontSize: { xs: '1rem', md: '1.08rem' } }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default SectionHeading;
