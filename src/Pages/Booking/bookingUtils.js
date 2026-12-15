// Shared constants and helpers for the booking flow.

export const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'https://kedarling-yatri-niwas-backend.vercel.app';

export const HOTEL_PHONE_DISPLAY = '+91 99609 73828';
export const HOTEL_PHONE_TEL = 'tel:+919960973828';
export const HOTEL_WHATSAPP = '919960973828';

export const MAX_NIGHTS = 30;
export const MAX_ROOMS_PER_TYPE = 5;

// Presentation details for each room category + type the server returns.
export const ROOM_TYPE_INFO = {
  'Suite|AC': {
    name: 'Suite – AC',
    description: 'Spacious air-conditioned suite with a sofa seating area and mini bar.',
    image: '/uploads/Suite8.jpeg',
  },
  'Suite|Non-AC': {
    name: 'Suite – Non-AC',
    description: 'Spacious suite with a sofa seating area and mini bar, cooled by fan.',
    image: '/uploads/Suite6.jpeg',
  },
  'Standard|AC': {
    name: 'Standard – AC',
    description: 'Comfortable air-conditioned room with attached bathroom.',
    image: '/uploads/g1.jpeg',
  },
  'Standard|Non-AC': {
    name: 'Standard – Non-AC',
    description: 'Comfortable room with attached bathroom, cooled by fan.',
    image: '/uploads/g3.jpeg',
  },
  'Standard|General': {
    name: 'General Room',
    description: 'Budget-friendly room for up to 4 guests with shared bathroom.',
    image: '/uploads/g4.jpeg',
  },
};

export const roomGroupKey = (room) => `${room.roomCategory}|${room.type}`;

export const roomTypeInfo = (key) =>
  ROOM_TYPE_INFO[key] || {
    name: key.replace('|', ' – '),
    description: '',
    image: '/uploads/g2.jpeg',
  };

// ---- Dates (kept as local "YYYY-MM-DD" strings to avoid timezone shifts) ----

const pad = (n) => String(n).padStart(2, '0');

export const toYMD = (date) => {
  if (!date) return '';
  if (typeof date === 'string') return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : toYMD(new Date(date));
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const fromYMD = (ymd) => {
  if (!ymd) return null;
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const todayYMD = () => toYMD(new Date());

export const addDaysYMD = (ymd, days) => {
  const d = fromYMD(ymd);
  d.setDate(d.getDate() + days);
  return toYMD(d);
};

export const nightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  return Math.round((fromYMD(checkOut) - fromYMD(checkIn)) / 86400000);
};

export const formatDate = (ymd, opts = {}) =>
  ymd
    ? fromYMD(ymd).toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        ...opts,
      })
    : '';

export const formatINR = (amount) =>
  `₹${Number(amount || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

export const validateStay = ({ checkIn, checkOut, adults }) => {
  if (!checkIn || !checkOut) return 'Please select check-in and check-out dates.';
  if (checkIn < todayYMD()) return 'Check-in date cannot be in the past.';
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return 'Check-out must be at least one day after check-in.';
  if (nights > MAX_NIGHTS) return `Online bookings are limited to ${MAX_NIGHTS} nights. Please call us for longer stays.`;
  if (!adults || adults < 1) return 'At least one adult is required.';
  return '';
};

// Indian mobile number: optional +91 / 0 prefix, then 10 digits starting 6-9.
export const normalisePhone = (phone) => {
  const digits = (phone || '').replace(/\D/g, '');
  const local = digits.length > 10 ? digits.slice(-10) : digits;
  return local;
};

export const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(normalisePhone(phone));

export const isValidEmail = (email) => !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const bookingReference = (id) => (id ? `KYN-${String(id).slice(-6).toUpperCase()}` : '');

// UPI details shown with the payment QR code (read from the QR image in src/Assets/QR1.jpeg).
export const UPI_ID = 'gpay-11245380150@okbizaxis';
export const UPI_PAYEE_NAME = 'Kedarling Yatri Nivas';

export const upiPayLink = (amount, note) =>
  `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_PAYEE_NAME)}&am=${Number(amount).toFixed(
    2
  )}&cu=INR${note ? `&tn=${encodeURIComponent(note)}` : ''}`;

export const isMobileDevice = () =>
  typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

// ---- WhatsApp booking message (no API: opens WhatsApp with the text ready to send) ----

const PAYMENT_LABEL = {
  online: 'UPI (paid online, please verify)',
  cash: 'Pay at hotel',
};

export const bookingWhatsappText = (booking) => {
  const { stay, guest, rooms = [] } = booking;
  const counts = {};
  rooms.forEach((r) => {
    const name = roomTypeInfo(roomGroupKey(r)).name;
    counts[name] = counts[name] || [];
    counts[name].push(r.roomNumber);
  });
  const roomLines = Object.entries(counts).map(
    ([name, numbers]) => `  • ${numbers.length} × ${name} (Room ${numbers.join(', ')})`
  );
  const guests = `${stay.adults} adult${stay.adults > 1 ? 's' : ''}${
    stay.children ? `, ${stay.children} child${stay.children > 1 ? 'ren' : ''}` : ''
  }`;
  const lines = [
    '*New booking – Kedarling Yatri Nivas*',
    '',
    `*Booking ID:* ${bookingReference(booking.id)}`,
    `*Name:* ${guest.name.trim()}`,
    `*Mobile:* +91 ${normalisePhone(guest.phone)}`,
    guest.email ? `*Email:* ${guest.email.trim()}` : null,
    '',
    `*Check-in:* ${formatDate(stay.checkIn)}`,
    `*Check-out:* ${formatDate(stay.checkOut)}`,
    `*Nights:* ${booking.nights}`,
    `*Guests:* ${guests}`,
    '*Rooms:*',
    ...roomLines,
    '',
    `*Total:* ${formatINR(booking.total)}`,
    `*Payment:* ${PAYMENT_LABEL[booking.paymentMethod] || booking.paymentMethod}`,
    guest.arrivalTime ? `*Arrival time:* ${guest.arrivalTime}` : null,
    guest.specialRequests && guest.specialRequests.trim() ? `*Requests:* ${guest.specialRequests.trim()}` : null,
    '',
    'Please confirm my booking. Thank you!',
  ];
  return lines.filter((l) => l !== null).join('\n');
};

export const bookingWhatsappLink = (booking) =>
  `https://wa.me/${HOTEL_WHATSAPP}?text=${encodeURIComponent(bookingWhatsappText(booking))}`;

// Open a tab straight from the click (so browsers don't block it); it is pointed at
// WhatsApp once the booking is saved, or closed if the booking fails.
export const openPendingWindow = () => {
  try {
    const win = window.open('', '_blank');
    if (!win) return null;
    win.document.write(
      '<!doctype html><title>Opening WhatsApp…</title><body style="font-family:sans-serif;display:grid;place-items:center;height:100vh;margin:0;color:#6B0F1A;background:#FBF6EE"><p>Saving your booking and opening WhatsApp…</p></body>'
    );
    return win;
  } catch (e) {
    return null;
  }
};
