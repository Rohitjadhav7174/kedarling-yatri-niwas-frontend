// Contact details and navigation used across the website.
export const SITE = {
  name: 'Kedarling Yatri Nivas',
  tagline: 'Hospitality in the heart of Kolhapur since 1955',
  phoneDisplay: '+91 99609 73828',
  phoneTel: 'tel:+919960973828',
  whatsapp: '919960973828',
  manager: 'Satish (Manager)',
  email: 'info@kedarlingyatrinivas.com',
  addressLines: ['Mahalaxmi Temple, Tarabai Road', 'Opp. Babujamal Darga', 'Kolhapur, Maharashtra'],
  mapEmbed: 'https://maps.google.com/maps?q=16.6945463653094,74.21958054196855&z=17&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=16.6945463653094,74.21958054196855',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Rooms', to: '/rooms-card' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Gallery', to: '/Gallery' },
  { label: 'Contact', to: '/Contact' },
];

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
