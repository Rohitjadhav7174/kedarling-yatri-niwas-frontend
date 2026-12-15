import React, { useState } from 'react';
import { Box, Button, Grid, Paper, Stack, TextField, Typography } from '@mui/material';
import {
  PhoneOutlined,
  MailOutline,
  PlaceOutlined,
  DirectionsOutlined,
  WhatsApp,
} from '@mui/icons-material';
import Layout from '../../Components/Layout/Layout';
import PageHero from '../../Components/ui/PageHero';
import SectionHeading from '../../Components/ui/SectionHeading';
import heroImage from '../../Assets/Urban Harmony at Sunset (2).png';
import { SITE, whatsappLink } from '../../siteConfig';

const px = { xs: 2, sm: 3, md: 5 };

function ContactCard({ icon, title, lines, action, href }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 3, md: 3.5 },
        flex: 1,
        borderRadius: 4,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        transition: 'all .3s',
        '&:hover': { borderColor: 'secondary.light', boxShadow: '0 16px 32px rgba(42,30,26,0.08)' },
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          bgcolor: 'primary.main',
          color: 'secondary.light',
          mb: 1,
        }}
      >
        {icon}
      </Box>
      <Typography variant="h6">{title}</Typography>
      {lines.map((l) => (
        <Typography key={l} color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          {l}
        </Typography>
      ))}
      <Box sx={{ mt: 'auto', pt: 1.5 }}>
        <Button
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          variant="text"
          sx={{ px: 0, fontWeight: 700 }}
        >
          {action} →
        </Button>
      </Box>
    </Paper>
  );
}

const Contactus = () => {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [showErrors, setShowErrors] = useState(false);
  const errors = {
    name: !form.name.trim() ? 'Please enter your name.' : '',
    message: !form.message.trim() ? 'Please write your message.' : '',
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (errors.name || errors.message) {
      setShowErrors(true);
      return;
    }
    const text = `Hello, I am ${form.name.trim()}${form.phone.trim() ? ` (${form.phone.trim()})` : ''}.\n\n${form.message.trim()}`;
    window.open(whatsappLink(text), '_blank', 'noopener');
  };

  return (
    <Layout>
      <PageHero
        image={heroImage}
        title="Contact Us"
        subtitle="We are happy to help with bookings, directions or any questions about your stay."
      />

      <Box sx={{ px, py: { xs: 6, md: 9 }, bgcolor: 'background.default' }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4} sx={{ display: 'flex' }}>
            <ContactCard
              icon={<PhoneOutlined />}
              title="Call us"
              lines={[SITE.phoneDisplay, SITE.manager]}
              action="Call now"
              href={SITE.phoneTel}
            />
          </Grid>
          <Grid item xs={12} md={4} sx={{ display: 'flex' }}>
            <ContactCard
              icon={<MailOutline />}
              title="Email us"
              lines={[SITE.email, 'We reply as soon as possible']}
              action="Send an email"
              href={`mailto:${SITE.email}`}
            />
          </Grid>
          <Grid item xs={12} md={4} sx={{ display: 'flex' }}>
            <ContactCard
              icon={<PlaceOutlined />}
              title="Visit us"
              lines={[SITE.addressLines.join(', ')]}
              action="Get directions"
              href={SITE.directions}
            />
          </Grid>
        </Grid>

        <Box sx={{ pt: { xs: 4, md: 6 } }}>
        <Grid container spacing={4} alignItems="stretch">
          <Grid item xs={12} md={7} sx={{ display: 'flex' }}>
            <Paper variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden', flex: 1, minHeight: { xs: 380, md: 0 }, display: 'flex', flexDirection: 'column' }}>
              <Box
                component="iframe"
                title="Kedarling Yatri Nivas location"
                src={SITE.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                sx={{ border: 0, width: '100%', flex: 1, minHeight: { xs: 320, md: 460 }, display: 'block' }}
              />
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                alignItems={{ xs: 'stretch', sm: 'center' }}
                justifyContent="space-between"
                sx={{ p: 2.5, bgcolor: '#fff' }}
              >
                <Box>
                  <Typography fontWeight={700}>{SITE.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {SITE.addressLines.join(', ')}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<DirectionsOutlined />}
                  href={SITE.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ flexShrink: 0 }}
                >
                  Get directions
                </Button>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5} sx={{ display: 'flex' }}>
            <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, flex: 1, bgcolor: '#fff' }}>
              <SectionHeading align="left" overline="Write to us" title="Send a message" sx={{ mb: 3 }} />
              <Box component="form" noValidate onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <TextField
                  label="Your name"
                  required
                  value={form.name}
                  onChange={set('name')}
                  error={showErrors && !!errors.name}
                  helperText={showErrors ? errors.name : ''}
                  autoComplete="name"
                />
                <TextField
                  label="Mobile number (optional)"
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                />
                <TextField
                  label="Your message"
                  required
                  multiline
                  minRows={5}
                  value={form.message}
                  onChange={set('message')}
                  error={showErrors && !!errors.message}
                  helperText={showErrors ? errors.message : 'E.g. dates of stay, number of guests, questions'}
                />
                <Button type="submit" variant="contained" size="large" startIcon={<WhatsApp />}>
                  Send via WhatsApp
                </Button>
                <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
                  Your message opens in WhatsApp, ready to send to our team.
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
        </Box>
      </Box>
    </Layout>
  );
};

export default Contactus;
