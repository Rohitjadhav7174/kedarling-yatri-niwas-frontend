import React from 'react';
import { Box, Typography } from '@mui/material';

// Small gold ornament: line — diamond — line
export function Ornament({ align = 'center', light = false, sx }) {
  const color = light ? 'rgba(224,190,115,0.9)' : '#C9973A';
  return (
    <Box
      aria-hidden
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        gap: 1.25,
        ...sx,
      }}
    >
      <Box sx={{ width: 44, height: '1px', bgcolor: color }} />
      <Box sx={{ width: 7, height: 7, border: `1px solid ${color}`, transform: 'rotate(45deg)' }} />
      <Box sx={{ width: 44, height: '1px', bgcolor: color }} />
    </Box>
  );
}

function SectionHeading({ overline, title, subtitle, align = 'center', light = false, sx }) {
  const centered = align === 'center';
  return (
    <Box sx={{ textAlign: align, mb: { xs: 5, md: 7 }, maxWidth: centered ? 780 : 'none', mx: centered ? 'auto' : 0, ...sx }}>
      {overline && (
        <Typography
          variant="overline"
          sx={{ color: light ? 'secondary.light' : 'secondary.dark', display: 'block', mb: 1.5, lineHeight: 1.6 }}
        >
          {overline}
        </Typography>
      )}
      <Typography
        variant="h2"
        component="h2"
        sx={{ fontSize: { xs: '2.2rem', sm: '2.6rem', md: '3.2rem' }, color: light ? '#fff' : 'text.primary' }}
      >
        {title}
      </Typography>
      <Ornament align={align} light={light} sx={{ mt: 2.5, mb: subtitle ? 2.5 : 0 }} />
      {subtitle && (
        <Typography
          sx={{
            color: light ? 'rgba(255,255,255,0.82)' : 'text.secondary',
            fontSize: { xs: '1rem', md: '1.1rem' },
                        maxWidth: 640,
            mx: centered ? 'auto' : 0,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

export default SectionHeading;
